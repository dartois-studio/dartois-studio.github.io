// Essai du programme des votes sur l'ordinateur, contre « npm run dev » (http://127.0.0.1:8787).
// Vide la base d'essai LOCALE (jamais celle en ligne : pas de --remote ici) avant chaque groupe.
// Usage : npm run essai
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';

const BASE = process.env.BASE || 'http://127.0.0.1:8787';
const ORIGINE = 'http://localhost:8080';
let ok = 0, ko = 0;

function verifier(nom, cond, detail) {
  if (cond) { ok++; console.log('  ✔ ' + nom); }
  else { ko++; console.log('  ✘ ' + nom + (detail !== undefined ? ' — ' + JSON.stringify(detail) : '')); }
}

async function api(chemin, { methode = 'GET', corps, origine = ORIGINE, ip, brut } = {}) {
  const h = {};
  if (origine) h.Origin = origine;
  if (ip) h['CF-Connecting-IP'] = ip;
  if (corps !== undefined || brut !== undefined) h['Content-Type'] = 'application/json';
  const r = await fetch(BASE + chemin, { method: methode, headers: h, body: brut ?? (corps !== undefined ? JSON.stringify(corps) : undefined) });
  let data = null;
  try { data = await r.json(); } catch { /* réponse vide */ }
  return { status: r.status, data, headers: r.headers };
}

// La base d'essai se lit et s'écrit par le serveur d'essai lui-même (porte /cdn-cgi/local/explorer,
// propre au serveur local) : l'écrire de l'extérieur pendant qu'il tourne lui fait couper les connexions.
// La porte nomme la base par son identifiant, lu dans wrangler.toml (une autre valeur ouvre une base vide,
// sans erreur : les essais écriraient à côté).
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
const viderVotes = () => sql('DELETE FROM duels; DELETE FROM choix; DELETE FROM envois_prix; DELETE FROM palmares; DELETE FROM scores; DELETE FROM votants;');

const duel = (votant, gauche, droite, resultat, extra = {}) =>
  api('/api/duel', { methode: 'POST', corps: { votant, pseudo: extra.pseudo || 'Testeur', gauche, droite, resultat }, ip: extra.ip });
const prix = (votant, choix, extra = {}) =>
  api('/api/prix', { methode: 'POST', corps: { votant, pseudo: extra.pseudo || 'Testeur', choix }, ip: extra.ip });
const fiche = async id => (await api('/api/etat')).data.miniatures.find(m => m.id === id);

/* ------------------------------------------------------------------ */
console.log('\nÉtat de départ');
await viderVotes();
const e0 = await api('/api/etat');
verifier('36 miniatures', e0.status === 200 && e0.data.miniatures.length === 36, e0.status);
verifier('accents gardés (« Épisode 4 »)', e0.data.miniatures[0].titre === 'Épisode 4', e0.data.miniatures[0].titre);
verifier('aucun match joué', e0.data.miniatures.every(m => m.J === 0));
verifier('aucun Racing Award', Object.keys(e0.data.awards).length === 0);
const ids = e0.data.miniatures.map(m => m.id);

/* ------------------------------------------------------------------ */
console.log('\nOrigine des demandes');
const v0 = randomUUID();
verifier('vote sans origine refusé (403)', (await api('/api/duel', { methode: 'POST', corps: {}, origine: null })).status === 403);
verifier('vote depuis un autre site refusé (403)', (await api('/api/duel', { methode: 'POST', corps: {}, origine: 'https://pirate.example' })).status === 403);
const pre = await api('/api/duel', { methode: 'OPTIONS' });
verifier('page autorisée : demande préalable acceptée', pre.status === 204 && pre.headers.get('access-control-allow-origin') === ORIGINE, pre.status);

/* ------------------------------------------------------------------ */
console.log('\nDemandes invalides');
const statut = async p => (await p).status;
verifier('identifiant invalide (400)', await statut(duel('pas-un-uuid', 'ep04', 'ep06', 'gauche')) === 400);
verifier('pseudo d\'une lettre (400)', await statut(duel(v0, 'ep04', 'ep06', 'gauche', { pseudo: 'a' })) === 400);
verifier('pseudo de 25 caractères (400)', await statut(duel(v0, 'ep04', 'ep06', 'gauche', { pseudo: 'x'.repeat(25) })) === 400);
verifier('même miniature des deux côtés (400)', await statut(duel(v0, 'ep04', 'ep04', 'gauche')) === 400);
verifier('miniature inconnue (400)', await statut(duel(v0, 'ep04', 'ep99', 'gauche')) === 400);
verifier('résultat inconnu (400)', await statut(duel(v0, 'ep04', 'ep06', 'les deux')) === 400);
verifier('demande illisible (400)', (await api('/api/duel', { methode: 'POST', brut: '{pas du json' })).status === 400);
verifier('demande trop longue (413)', (await api('/api/duel', { methode: 'POST', brut: JSON.stringify({ x: 'y'.repeat(3000) }) })).status === 413);
verifier('rien d\'enregistré par ces refus', (await sql('SELECT COUNT(*) AS c FROM votants'))[0].c === 0);

/* ------------------------------------------------------------------ */
console.log('\nDuels');
const r1 = await duel(v0, 'ep04', 'ep06', 'gauche', { pseudo: '  Lucas \u0007 du   Nord  ' });
verifier('victoire enregistrée', r1.status === 200 && r1.data.ok && r1.data.exploit === false, r1);
const a = await fiche('ep04'), b = await fiche('ep06');
verifier('gagnante : 1 match, 1 victoire', a.J === 1 && a.V === 1 && a.D === 0, a);
verifier('perdante : 1 match, 1 défaite', b.J === 1 && b.D === 1 && b.V === 0, b);
verifier('pseudo nettoyé (« Lucas du Nord »)', (await sql(`SELECT pseudo FROM votants WHERE id='${v0}'`))[0].pseudo === 'Lucas du Nord');
const r2 = await duel(v0, 'ep06', 'ep04', 'droite');
verifier('même duel rejoué dans l\'autre sens refusé (409)', r2.status === 409, r2);
verifier('… et le score n\'a pas bougé', (await fiche('ep04')).J === 1);
const r3 = await duel(v0, 'ep07', 'ep08', 'nul', { pseudo: 'Lucas' });
const c = await fiche('ep07'), d = await fiche('ep08');
verifier('match nul : un nul pour chacune', r3.status === 200 && c.N === 1 && d.N === 1 && c.J === 1 && d.J === 1, [c, d]);
verifier('pseudo changé gardé (« Lucas »)', (await sql(`SELECT pseudo FROM votants WHERE id='${v0}'`))[0].pseudo === 'Lucas');
verifier('les deux votes enregistrés', (await sql('SELECT COUNT(*) AS c FROM duels'))[0].c === 2);
verifier('l\'adresse n\'est jamais gardée en clair', !/127\.0\.0\.1|::1|^inconnue$/.test((await sql('SELECT ip FROM votants'))[0].ip));

/* ------------------------------------------------------------------ */
console.log('\nExploit');
await viderVotes();
// ep04 dernière, ep06 première, toutes deux avec 20 matchs ; les autres à 10 matchs, 3 victoires.
await sql("INSERT INTO scores (miniature, j, v, n, d, x) SELECT id, 10, 3, 0, 7, 0 FROM miniatures; " +
    "UPDATE scores SET j = 20, v = 0, d = 20 WHERE miniature = 'ep04'; UPDATE scores SET j = 20, v = 20, d = 0 WHERE miniature = 'ep06';");
const vx = randomUUID();
const x1 = await duel(vx, 'ep04', 'ep06', 'gauche');
verifier('la dernière bat la première : exploit', x1.data && x1.data.exploit === true, x1);
verifier('… +1 exploit compté', (await fiche('ep04')).X === 1);
const x2 = await duel(vx, 'ep06', 'ep07', 'gauche');
verifier('la première bat une moins bien classée : pas d\'exploit', x2.data && x2.data.exploit === false, x2);
const x3 = await duel(vx, 'ep08', 'ep06', 'gauche');
verifier('une miniature à moins de 12 matchs ne fait pas d\'exploit', x3.data && x3.data.exploit === false, x3);
// DS-008 : à égalité parfaite, même rang. Toutes à 20 matchs, 5 victoires : la dernière par numéro
// d'épisode qui bat la première n'est pas un exploit (l'ancienne règle les mettait 35 places à part).
await viderVotes();
await sql('INSERT INTO scores (miniature, j, v, n, d, x) SELECT id, 20, 5, 0, 15, 0 FROM miniatures;');
const x4 = await duel(randomUUID(), 'ep41', 'ep04', 'gauche');
verifier('égalité parfaite : même rang, pas d\'exploit', x4.data && x4.data.exploit === false, x4);

/* ------------------------------------------------------------------ */
console.log('\nPodium et prix');
await viderVotes();
const p1 = randomUUID(), p2 = randomUUID();
verifier('deux médailles sur la même miniature (400)', await statut(prix(p1, { or: 'ep04', argent: 'ep04' })) === 400);
verifier('prix inconnu (400)', await statut(prix(p1, { goat: 'ep04' })) === 400);
verifier('miniature inconnue (400)', await statut(prix(p1, { image: 'ep99' })) === 400);
verifier('podium et prix enregistrés', await statut(prix(p1, { or: 'ep04', argent: 'ep06', bronze: 'ep07', image: 'ep04', drole: 'ep09' })) === 200);
await prix(p2, { or: 'ep06', image: 'ep04' });
let aw = (await api('/api/etat')).data.awards;
verifier('« La plus belle image » : ep04, 2 voix', aw.image && aw.image[0].id === 'ep04' && aw.image[0].voix === 2, aw.image);
verifier('médaille d\'or : une voix chacune pour ep04 et ep06', aw.or && aw.or.length === 2 && aw.or.every(x => x.voix === 1), aw.or);
// p1 change d'avis : image → ep08, bronze retiré, drôle inchangé.
await prix(p1, { or: 'ep04', argent: 'ep06', image: 'ep08', drole: 'ep09' });
aw = (await api('/api/etat')).data.awards;
const voix = (k, id) => ((aw[k] || []).find(x => x.id === id) || { voix: 0 }).voix;
verifier('changement d\'avis : ep04 perd une voix, ep08 en gagne une', voix('image', 'ep04') === 1 && voix('image', 'ep08') === 1, aw.image);
verifier('bronze retiré : plus de voix', !aw.bronze, aw.bronze);
verifier('drôle inchangé : toujours 1 voix', voix('drole', 'ep09') === 1, aw.drole);
verifier('choix gardés : 4 pour le premier votant', (await sql(`SELECT COUNT(*) AS c FROM choix WHERE votant='${p1}'`))[0].c === 4);

/* ------------------------------------------------------------------ */
console.log('\nVotant bloqué');
await sql(`UPDATE votants SET bloque = 1 WHERE id = '${p1}'`);
verifier('ses duels sont refusés (403)', await statut(duel(p1, 'ep04', 'ep06', 'gauche')) === 403);
verifier('ses prix aussi (403)', await statut(prix(p1, { or: 'ep04' })) === 403);

/* ------------------------------------------------------------------ */
console.log('\nLimites contre les abus');
await viderVotes();
// L'adresse vue par le programme : le serveur d'essai prend-il celle qu'on lui donne ?
await duel(randomUUID(), 'ep04', 'ep06', 'gauche', { ip: '203.0.113.1' });
await duel(randomUUID(), 'ep04', 'ep06', 'gauche', { ip: '203.0.113.2' });
const adressesDistinctes = (await sql('SELECT COUNT(DISTINCT ip) AS c FROM votants'))[0].c === 2;
console.log(adressesDistinctes ? '  (le serveur d\'essai prend l\'adresse donnée)' : '  (le serveur d\'essai impose sa propre adresse : une seule pour tous)');
await viderVotes();

// 20 nouveaux votants par heure depuis une adresse, pas un de plus.
let refus = 0;
for (let i = 0; i < 20; i++) if ((await duel(randomUUID(), 'ep04', 'ep06', 'gauche', { ip: '203.0.113.10' })).status !== 200) refus++;
verifier('20 nouveaux votants depuis une adresse : acceptés', refus === 0, refus);
verifier('le 21e est refusé (429)', await statut(duel(randomUUID(), 'ep04', 'ep06', 'gauche', { ip: '203.0.113.10' })) === 429);
if (adressesDistinctes) verifier('… mais pas depuis une autre adresse', await statut(duel(randomUUID(), 'ep04', 'ep06', 'gauche', { ip: '203.0.113.11' })) === 200);

// 100 duels par heure pour un votant.
await viderVotes();
const paires = [];
for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) paires.push([ids[i], ids[j]]);
const gros = randomUUID();
refus = 0;
for (let i = 0; i < 100; i++) if ((await duel(gros, paires[i][0], paires[i][1], 'gauche', { ip: '203.0.113.20' })).status !== 200) refus++;
verifier('100 duels d\'un même votant en une heure : acceptés', refus === 0, refus);
verifier('le 101e est refusé (429)', await statut(duel(gros, paires[100][0], paires[100][1], 'gauche', { ip: '203.0.113.20' })) === 429);

// 300 duels par heure depuis une adresse (2 votants de plus = 300 en tout).
refus = 0;
for (const v of [randomUUID(), randomUUID()]) {
  for (let i = 0; i < 100; i++) if ((await duel(v, paires[i][0], paires[i][1], 'gauche', { ip: '203.0.113.20' })).status !== 200) refus++;
}
verifier('300 duels depuis une adresse : acceptés', refus === 0, refus);
verifier('le 301e, d\'un nouveau votant, est refusé (429)', await statut(duel(randomUUID(), 'ep04', 'ep06', 'gauche', { ip: '203.0.113.20' })) === 429);
const tot = await api('/api/etat');
verifier('les scores comptent exactement les 300 duels', tot.data.miniatures.reduce((s, m) => s + m.J, 0) === 600);

// 1 000 duels par jour depuis une adresse (DS-011). Les 998 premiers sont écrits directement dans la base,
// datés d'il y a deux heures : ils comptent pour la journée, pas pour l'heure.
await viderVotes();
await duel(randomUUID(), 'ep04', 'ep06', 'gauche', { ip: '203.0.113.30' });
const empreinte = (await sql('SELECT ip FROM votants'))[0].ip;
const ilYa2h = Math.floor(Date.now() / 1000) - 7200;
await sql(`INSERT INTO votants (id, pseudo, ip, cree) VALUES ('charge-1', 'Charge', '${empreinte}', ${ilYa2h}), ('charge-2', 'Charge', '${empreinte}', ${ilYa2h});
  INSERT INTO duels (votant, gauche, droite, gagnant, exploit, paire, ip, cree)
    SELECT v.id, a.id, b.id, a.id, 0, a.id || '|' || b.id, '${empreinte}', ${ilYa2h}
    FROM (SELECT id FROM votants WHERE id LIKE 'charge-%') v, miniatures a JOIN miniatures b ON a.id < b.id
    ORDER BY v.id, a.id, b.id LIMIT 998`);
verifier('999 duels dans la journée depuis une adresse', (await sql(`SELECT COUNT(*) AS c FROM duels WHERE ip = '${empreinte}'`))[0].c === 999);
verifier('le 1 000e est accepté', await statut(duel(randomUUID(), 'ep04', 'ep06', 'gauche', { ip: '203.0.113.30' })) === 200);
const jour = await duel(randomUUID(), 'ep04', 'ep06', 'gauche', { ip: '203.0.113.30' });
verifier('le 1 001e est refusé (429, « reviens demain »)', jour.status === 429 && /demain/.test(jour.data.erreur), jour);

/* ------------------------------------------------------------------ */
console.log('\nLimites du podium et des prix (DS-011)');
await viderVotes();
const fan = randomUUID();
refus = 0;
for (let i = 0; i < 60; i++) if ((await prix(fan, { or: ids[i % ids.length] }, { ip: '203.0.113.40' })).status !== 200) refus++;
verifier('60 changements de podium d\'un votant en une heure : acceptés', refus === 0, refus);
verifier('le 61e est refusé (429)', await statut(prix(fan, { or: ids[60 % ids.length] }, { ip: '203.0.113.40' })) === 429);
verifier('… un envoi qui ne change rien passe toujours', await statut(prix(fan, { or: ids[59 % ids.length] }, { ip: '203.0.113.40' })) === 200);
verifier('… et l\'or refusé n\'a pas bougé', (await sql(`SELECT miniature FROM choix WHERE votant = '${fan}'`))[0].miniature === ids[59 % ids.length]);
verifier('le votant ne garde qu\'une ligne d\'envoi par changement', (await sql(`SELECT COUNT(*) AS c FROM envois_prix WHERE votant = '${fan}'`))[0].c === 60);

// 300 changements par heure depuis une adresse (4 votants de plus = 300 en tout).
refus = 0;
for (const v of [randomUUID(), randomUUID(), randomUUID(), randomUUID()]) {
  for (let i = 0; i < 60; i++) if ((await prix(v, { or: ids[i % ids.length] }, { ip: '203.0.113.40' })).status !== 200) refus++;
}
verifier('300 changements de prix depuis une adresse : acceptés', refus === 0, refus);
verifier('le 301e, d\'un nouveau votant, est refusé (429)', await statut(prix(randomUUID(), { or: ids[0] }, { ip: '203.0.113.40' })) === 429);

// Une heure plus tard : les envois vieillis ne comptent plus, et le votant efface les siens au passage.
await sql(`UPDATE envois_prix SET cree = cree - 3601`);
verifier('une heure après, le votant peut de nouveau changer', await statut(prix(fan, { or: ids[1] }, { ip: '203.0.113.40' })) === 200);
verifier('… et ses vieux envois sont effacés', (await sql(`SELECT COUNT(*) AS c FROM envois_prix WHERE votant = '${fan}'`))[0].c === 1);

await viderVotes();
console.log(`\n${ok} vérifications réussies, ${ko} en échec.`);
process.exit(ko ? 1 : 0);
