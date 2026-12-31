// Essai des cœurs de la rétro 2026 (DS-015) sur l'ordinateur, contre « npm run dev » (http://127.0.0.1:8787).
// Vide les cœurs de la base d'essai LOCALE (jamais celle en ligne) et remet le vote ouvert à la fin.
// Usage : npm run retro:essai
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';

const BASE = process.env.BASE || 'http://127.0.0.1:8787';
const ORIGINE = 'http://localhost:8080';
let ok = 0, ko = 0;

function verifier(nom, cond, detail) {
  if (cond) { ok++; console.log('  ✔ ' + nom); }
  else { ko++; console.log('  ✘ ' + nom + (detail !== undefined ? ' — ' + JSON.stringify(detail) : '')); }
}

async function api(chemin, { methode = 'GET', corps, origine = ORIGINE, ip } = {}) {
  const h = {};
  if (origine) h.Origin = origine;
  if (ip) h['CF-Connecting-IP'] = ip;
  if (corps !== undefined) h['Content-Type'] = 'application/json';
  const r = await fetch(BASE + chemin, { method: methode, headers: h, body: corps !== undefined ? JSON.stringify(corps) : undefined });
  let data = null;
  try { data = await r.json(); } catch { /* réponse vide */ }
  return { status: r.status, data };
}

// Même porte que test/essai.mjs : la base d'essai se lit et s'écrit par le serveur d'essai lui-même.
const BASE_ID = readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8').match(/^database_id\s*=\s*"([^"]+)"/m)[1];
async function sql(commandes) {
  const batch = commandes.split(';').map(s => s.trim()).filter(Boolean).map(sql => ({ sql }));
  const r = await fetch(`${BASE}/cdn-cgi/local/explorer/api/d1/database/${BASE_ID}/raw`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ batch }) });
  const j = await r.json();
  if (!j.success) throw new Error('requête refusée : ' + JSON.stringify(j.errors));
  const { columns, rows } = j.result[j.result.length - 1].results;
  return rows.map(row => Object.fromEntries(columns.map((c, i) => [c, row[i]])));
}
const regler = valeur => sql(`UPDATE reglages SET valeur = '${valeur}' WHERE cle = 'retro_revelation'`);   // 'non', 'clos' ou 'oui'
const viderRetro = () => sql(`DELETE FROM retro_coeurs; DELETE FROM retro_totaux; DELETE FROM retro_envois; DELETE FROM retro_bloques; DELETE FROM retro_profils;
                              UPDATE reglages SET valeur = 'non' WHERE cle = 'retro_revelation'`);
const coeur = (votant, affiche, oui = true, extra = {}) =>
  api('/api/coeur', { methode: 'POST', corps: { votant, affiche, coeur: oui }, ip: extra.ip || '10.0.0.1', origine: extra.origine });
const total = async affiche => ((await sql(`SELECT n FROM retro_totaux WHERE affiche = '${affiche}'`))[0] || { n: 0 }).n;

/* ------------------------------------------------------------------ */
console.log('\nPendant le vote');
await viderRetro();
const r0 = await api('/api/retro');
verifier('GET /api/retro répond', r0.status === 200, r0.status);
verifier('vote ouvert, totaux cachés', r0.data.revelation === false && r0.data.clos === false && !('coeurs' in r0.data), r0.data);
// DS-019 : plus d'écran d'arrivée à choisir (les duels sont fermés), la réponse ne le dit plus.
verifier('plus d\'écran d\'arrivée dans la réponse', !('arrivee' in r0.data), r0.data);

const a = randomUUID(), b = randomUUID();
let r = await coeur(a, 'ep33');
verifier('un cœur posé', r.status === 200 && r.data.ok, r);
verifier('total de l\'affiche : 1', await total('ep33') === 1);
r = await coeur(a, 'ep33');
verifier('le même cœur renvoyé ne compte pas deux fois', r.status === 200 && await total('ep33') === 1);
await coeur(b, 'ep33');
await coeur(b, 'ldc4');
verifier('deux votants sur la même affiche : 2', await total('ep33') === 2);
verifier('un débrief de Ligue des champions accepte un cœur', await total('ldc4') === 1);
r = await coeur(b, 'ldc4', false);
verifier('un cœur retiré', r.status === 200 && await total('ldc4') === 0);
r = await coeur(b, 'ldc4', false);
verifier('retirer un cœur absent ne fait rien', r.status === 200 && await total('ldc4') === 0);
const envois = (await sql(`SELECT COUNT(*) AS c FROM retro_envois`))[0].c;
verifier('relevé : 4 changements (les renvois sans effet ne comptent pas)', envois === 4, envois);

console.log('\nDemandes refusées');
r = await coeur(a, 'ep99');
verifier('affiche inconnue : 400', r.status === 400, r);
r = await coeur(a, 'ldc7');
verifier('débrief inconnu : 400', r.status === 400, r);
r = await api('/api/coeur', { methode: 'POST', corps: { votant: a, affiche: 'ep01', coeur: 'oui' } });
verifier('cœur ni vrai ni faux : 400', r.status === 400, r);
r = await coeur('pas-un-identifiant', 'ep01');
verifier('identifiant invalide : 400', r.status === 400, r);
r = await coeur(randomUUID(), 'ep01', true, { origine: 'https://ailleurs.example' });
verifier('origine refusée : 403', r.status === 403, r);
// DS-019 : un votant des ♥ se bloque par la table retro_bloques, qu'il ait joué aux duels ou non.
const bloque = randomUUID();
await sql(`INSERT INTO retro_bloques (votant, cree) VALUES ('${bloque}', 0)`);
r = await coeur(bloque, 'ep01');
verifier('votant bloqué au back-office : 403', r.status === 403, r);
r = await coeur(bloque, 'ep01', false);
verifier('… même pour retirer un cœur', r.status === 403, r);
await sql(`DELETE FROM retro_bloques WHERE votant = '${bloque}'`);
verifier('débloqué, il peut voter', (await coeur(bloque, 'ep01')).status === 200);
await coeur(bloque, 'ep01', false);

console.log('\nQui vote (prénom, e-mail et pseudos facultatifs)');
const profil = (votant, corps, origine) => api('/api/profil', { methode: 'POST', corps: { votant, ...corps }, ip: '10.0.0.1', origine });
const enBase = async v => (await sql(`SELECT prenom, email, instagram, x FROM retro_profils WHERE votant = '${v}'`))[0];
r = await profil(randomUUID(), { prenom: 'Fantôme' });
verifier('sans aucun cœur : 403', r.status === 403, r);
r = await profil(a, { prenom: '  Léa   Rose ' });
verifier('le prénom seul suffit', r.status === 200 && JSON.stringify(await enBase(a)) === '{"prenom":"Léa Rose","email":null,"instagram":null,"x":null}', await enBase(a));
r = await profil(a, { prenom: 'Léa', email: 'lea@example.org', instagram: '@lea.rose', x: '@lea_62' });
verifier('un second envoi remplace le premier : Instagram et X ensemble, @ retiré', r.status === 200 && JSON.stringify(await enBase(a)) === '{"prenom":"Léa","email":"lea@example.org","instagram":"lea.rose","x":"lea_62"}', await enBase(a));
for (const [nom, corps] of [['prénom vide', { prenom: '  ' }], ['prénom absent', {}], ['prénom sans lettre', { prenom: '123' }], ['prénom de 31 lettres', { prenom: 'a'.repeat(31) }],
  ['prénom qui n\'est pas un texte', { prenom: ['Léa'] }], ['e-mail incomplet', { prenom: 'Léa', email: 'lea@example' }], ['pseudo X avec un lien', { prenom: 'Léa', x: 'x.com/lea' }], ['pseudo Instagram avec un lien', { prenom: 'Léa', instagram: 'instagram.com/lea' }],
  ['réseau inconnu', { prenom: 'Léa', reseau: 'myspace', pseudo: 'lea' }]]) {
  r = await profil(a, corps);
  verifier(`${nom} : 400`, r.status === 400, r);
}
verifier('… et rien n\'a changé', (await enBase(a)).email === 'lea@example.org');
r = await profil(a, { prenom: 'Léa', reseau: 'x', pseudo: '@lea_62' });
verifier('une page d\'avant DS-045 (un seul pseudo) est encore comprise', r.status === 200 && JSON.stringify(await enBase(a)) === '{"prenom":"Léa","email":null,"instagram":null,"x":"lea_62"}', await enBase(a));
verifier('origine refusée : 403', (await profil(a, { prenom: 'Léa' }, 'https://ailleurs.example')).status === 403);
verifier('la page publique ne peut pas relire les prénoms', (await api('/api/profil')).status === 404 && !JSON.stringify((await api('/api/retro')).data).includes('Léa'));
const moi = votant => api('/api/moi', { methode: 'POST', corps: { votant } });
r = await moi(a);
verifier('/api/moi : ses cœurs, et qu\'il y a un prénom sans le dire', JSON.stringify(r.data) === '{"coeurs":["ep33"],"profil":true}', r);
verifier('… un inconnu n\'a rien', JSON.stringify((await moi(randomUUID())).data) === '{"coeurs":[],"profil":false}');
verifier('… identifiant invalide : 400', (await moi('x')).status === 400);
r = await profil(a, { effacer: true });
verifier('effacer ses infos ; ses cœurs restent', r.status === 200 && !(await enBase(a)) && await total('ep33') === 2, r);

console.log('\nLimites');
const ipFoule = '10.0.0.99';
let refus = null;
for (let i = 0; i < 21 && !refus; i++) {
  const x = await coeur(randomUUID(), 'ep10', true, { ip: ipFoule });
  if (x.status !== 200) refus = { i, ...x };
}
verifier('le 21e nouveau votant d\'une même adresse en une heure : 429', refus && refus.i === 20 && refus.status === 429, refus);
r = await coeur(a, 'ep10', true, { ip: ipFoule });
verifier('un votant venu d\'ailleurs, nouveau sur cette adresse : 429 aussi', r.status === 429, r);
const venu = (await sql(`SELECT votant FROM retro_coeurs WHERE affiche = 'ep10' LIMIT 1`))[0].votant;
r = await coeur(venu, 'ep11', true, { ip: ipFoule });
verifier('un votant déjà venu de cette adresse continue', r.status === 200, r);
verifier('les cœurs refusés ne sont pas comptés', await total('ep10') === 20);

console.log('\nVote clos, résultat pas encore révélé (DS-044)');
await profil(a, { prenom: 'Léa' });
await regler('clos');
const rc = await api('/api/retro');
verifier('la page apprend que le vote est clos, sans aucun total', JSON.stringify(rc.data) === '{"revelation":false,"clos":true}', rc.data);
r = await coeur(randomUUID(), 'ep01', true, { ip: '10.0.0.2' });
verifier('poser un cœur : 409', r.status === 409 && await total('ep01') === 0, r);
r = await coeur(a, 'ep33', false);
verifier('retirer un cœur : 409', r.status === 409 && await total('ep33') === 2, r);
r = await profil(a, { prenom: 'Autre' });
verifier('donner ou changer son prénom : 409', r.status === 409 && (await enBase(a)).prenom === 'Léa', r);
verifier('… mais l\'effacer reste possible', (await profil(a, { effacer: true })).status === 200 && !(await enBase(a)));
verifier('/api/moi rend toujours ses cœurs', (await moi(a)).data.coeurs.join() === 'ep33');
// Des cœurs en route au moment de la clôture : ceux acceptés sont comptés, les autres refusés, et rien n'arrive ensuite.
await regler('non');
const volee = Array.from({ length: 15 }, (_, i) => coeur(randomUUID(), 'ep20', true, { ip: `10.0.1.${i}` }));
await regler('clos');
const fige = await total('ep20'), rendus = await Promise.all(volee);
const pris = rendus.filter(x => x.status === 200).length;
verifier(`clôture pendant une volée de cœurs : ${pris} acceptés, le total n'a pas bougé ensuite`,
  pris === fige && await total('ep20') === fige && rendus.every(x => [200, 409].includes(x.status)), { fige, pris, statuts: rendus.map(x => x.status) });

console.log('\nRévélation');
await regler('oui');
const r1 = await api('/api/retro');
verifier('révélé : les totaux sont publics', r1.data.revelation === true && r1.data.clos === true && r1.data.coeurs.ep33 === 2 && r1.data.coeurs.ep10 === 20, r1.data);
verifier('une affiche sans cœur n\'apparaît pas', !('ldc4' in r1.data.coeurs), r1.data.coeurs);
r = await coeur(randomUUID(), 'ep01');
verifier('vote clos : 409', r.status === 409, r);
r = await coeur(a, 'ep33', false);
verifier('retirer après la révélation : 409 aussi', r.status === 409 && await total('ep33') === 2, r);
await regler('non');
const r2 = await api('/api/retro');
verifier('retour au vote : totaux de nouveau cachés', r2.data.revelation === false && r2.data.clos === false && !('coeurs' in r2.data), r2.data);

verifier('… et les cœurs sont de nouveau acceptés', (await coeur(randomUUID(), 'ep01', true, { ip: '10.0.0.3' })).status === 200);

await viderRetro();
console.log(`\n${ok} réussis, ${ko} en échec`);
process.exit(ko ? 1 : 0);
