// Essai du back-office sur l'ordinateur, contre « npm run dev » (votes, port 8787) et
// « npm run admin:dev » (back-office, port 8788), qui partagent la base d'essai LOCALE.
// Vide les cœurs de cette base avant et après. Usage : npm run admin:essai
// Depuis DS-019 (lot L-racing-club-vote-coeurs), le back-office ne connaît que les votants des ♥.
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { MOT_DE_PASSE_LOCAL, seConnecter } from './outils-admin.mjs';
import { idVideo, lireFlux } from '../src/youtube.js';

const VOTES = process.env.VOTES || 'http://127.0.0.1:8787';
const ADMIN = process.env.ADMIN || 'http://127.0.0.1:8788';
const ORIGINE = 'http://localhost:8080';
let ok = 0, ko = 0;
function verifier(nom, cond, detail) {
  if (cond) { ok++; console.log('  ✔ ' + nom); }
  else { ko++; console.log('  ✘ ' + nom + (detail !== undefined ? ' — ' + JSON.stringify(detail) : '')); }
}

let SESSION = '';   // en-tête Cookie du back-office, posé par la section « Connexion »
async function appel(base, chemin, { corps, origine, type = 'application/json', ip, cookie = base === ADMIN ? SESSION : '' } = {}) {
  const h = {};
  if (cookie) h.Cookie = cookie;
  if (origine) h.Origin = origine;
  if (ip) h['CF-Connecting-IP'] = ip;
  if (corps !== undefined) h['Content-Type'] = type;
  const r = await fetch(base + chemin, { method: corps === undefined ? 'GET' : 'POST', headers: h, body: corps === undefined ? undefined : JSON.stringify(corps) });
  let data = null; try { data = await r.json(); } catch { /* page */ }
  return { status: r.status, data };
}
const admin = (chemin, corps, opts = {}) => appel(ADMIN, chemin, { corps, origine: corps === undefined ? undefined : ADMIN, ...opts });
const coeur = (votant, affiche, ip, oui = true) => appel(VOTES, '/api/coeur', { corps: { votant, affiche, coeur: oui }, origine: ORIGINE, ip });

const BASE_ID = readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8').match(/^database_id\s*=\s*"([^"]+)"/m)[1];
async function sql(commandes) {
  const batch = commandes.split(';').map(s => s.trim()).filter(Boolean).map(sql => ({ sql }));
  const r = await fetch(`${VOTES}/cdn-cgi/local/explorer/api/d1/database/${BASE_ID}/raw`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ batch }) });
  const j = await r.json();
  if (!j.success) throw new Error('requête refusée : ' + JSON.stringify(j.errors));
}
const viderRetro = () => sql(`DELETE FROM retro_coeurs; DELETE FROM retro_totaux; DELETE FROM retro_envois; DELETE FROM retro_bloques; DELETE FROM retro_profils;
                              DELETE FROM essais_connexion; UPDATE reglages SET valeur = 'non' WHERE cle = 'retro_revelation'`);

/* ------------------------------------------------------------------ */
// Décision du 12/12/2026 : un mot de passe (secret MOT_DE_PASSE) au lieu de Cloudflare Access.
console.log('\nConnexion');
await viderRetro();
const IP = () => `198.51.100.${1 + Math.floor(Math.random() * 250)}`;   // une adresse neuve par essai
const essai = (mdp, { ip = IP(), origine = ADMIN, type = 'application/x-www-form-urlencoded' } = {}) =>
  fetch(ADMIN + '/connexion', {
    method: 'POST', redirect: 'manual',
    headers: { 'Content-Type': type, 'CF-Connecting-IP': ip, ...(origine ? { Origin: origine } : {}) },
    body: new URLSearchParams({ utilisateur: 'guillaume', mot_de_passe: mdp }),
  });
const accueil = await fetch(ADMIN + '/');
const accueilTexte = await accueil.text();
verifier('sans session, / montre la page de connexion', accueil.status === 200 && /name="mot_de_passe"/.test(accueilTexte) && !/Qui a voté/.test(accueilTexte));
verifier('sans session, les données sont refusées (401)', (await appel(ADMIN, '/api/votants', { cookie: '' })).status === 401);
verifier('sans session, une suppression aussi (401)', (await appel(ADMIN, '/api/supprimer', { corps: { votants: [] }, origine: ADMIN, cookie: '' })).status === 401);
const faux = await essai('pas-le-bon-mot-de-passe');
verifier('mauvais mot de passe : 401, page avec message, pas de cookie', faux.status === 401 && /incorrect/.test(await faux.text()) && !faux.headers.get('set-cookie'));
verifier('connexion sans origine refusée (403)', (await essai(MOT_DE_PASSE_LOCAL, { origine: null })).status === 403);
verifier('connexion depuis un autre site refusée (403)', (await essai(MOT_DE_PASSE_LOCAL, { origine: 'https://pirate.example' })).status === 403);
verifier('connexion envoyée en JSON refusée (415)', (await essai(MOT_DE_PASSE_LOCAL, { type: 'application/json' })).status === 415);
const bon = await essai(MOT_DE_PASSE_LOCAL);
const cookie = bon.headers.get('set-cookie') || '';
verifier('bon mot de passe : renvoi vers /, cookie de session', bon.status === 303 && bon.headers.get('location') === '/' && /^rc_session=\d{10}\.[0-9a-f]{64};/.test(cookie), [bon.status, cookie.split(';')[0]]);
verifier('… cookie fermé aux scripts, réservé à https, 30 jours', /HttpOnly/.test(cookie) && /Secure/.test(cookie) && /SameSite=Lax/.test(cookie) && /Max-Age=2592000/.test(cookie));
SESSION = await seConnecter(ADMIN);
verifier('avec la session, les données se lisent', (await appel(ADMIN, '/api/votants')).status === 200);
verifier('session fabriquée à la main refusée (401)', (await appel(ADMIN, '/api/votants', { cookie: 'rc_session=9999999999.' + '0'.repeat(64) })).status === 401);
const ipBloquee = IP();
for (let i = 0; i < 10; i++) await essai('mauvais-' + i, { ip: ipBloquee });
const bloque = await essai(MOT_DE_PASSE_LOCAL, { ip: ipBloquee });
verifier('après 10 essais ratés, même le bon mot de passe attend une heure (429)', bloque.status === 429 && /une heure/.test(await bloque.text()) && !bloque.headers.get('set-cookie'));
verifier('… les autres adresses entrent toujours', (await essai(MOT_DE_PASSE_LOCAL)).status === 303);

console.log('\nLa page et la porte');
const page = await fetch(ADMIN + '/', { headers: { Cookie: SESSION } });
const pageTexte = await page.text();
verifier('la page du back-office s\'ouvre', page.status === 200 && /Qui a voté/.test(pageTexte));
verifier('… avec le classement et la présentation (DS-041, DS-042)', /data-onglet="classement"/.test(pageTexte) && /id="presenter"/.test(pageTexte));
verifier('… sans onglet Miniatures ni bascule des duels', !/data-onglet="miniatures"/.test(pageTexte) && !/s'ouvre sur les duels/.test(pageTexte));
verifier('… avec l\'onglet Visuels (DS-020) et son style recopié dans les images', /data-onglet="visuels"/.test(pageTexte) && /<style id="cssVisuel">/.test(pageTexte));
for (const chemin of ['/api/miniatures', '/api/youtube', '/img/ep04-00000000.webp']) {
  verifier(`${chemin} fermé (404)`, (await admin(chemin)).status === 404);
}
verifier('/api/site/arrivee fermé (404)', (await admin('/api/site/arrivee', { arrivee: 'duels' })).status === 404);
verifier('suppression sans origine refusée (403)', (await admin('/api/supprimer', { votants: [] }, { origine: null })).status === 403);
verifier('suppression depuis un autre site refusée (403)', (await admin('/api/supprimer', { votants: [] }, { origine: 'https://pirate.example' })).status === 403);
verifier('suppression envoyée comme formulaire refusée (415)', (await admin('/api/supprimer', { votants: [] }, { type: 'text/plain' })).status === 415);
verifier('identifiant invalide (400)', (await admin('/api/supprimer', { votants: ['pas-un-uuid'] })).status === 400);
verifier('plus de 100 votants à la fois (400)', (await admin('/api/supprimer', { votants: Array.from({ length: 101 }, randomUUID) })).status === 400);

/* ------------------------------------------------------------------ */
console.log('\nQui a voté (DS-019)');
const lea = randomUUID(), spam = randomUUID(), tom = randomUUID();
await coeur(lea, 'ep33', '203.0.113.1'); await coeur(lea, 'ldc2', '203.0.113.1');
for (const a of ['ep01', 'ep02', 'ep03', 'ep33']) await coeur(spam, a, '203.0.113.1');
await coeur(tom, 'ep10', '203.0.113.2');
const liste = (await admin('/api/votants')).data;
verifier('3 votants, 7 cœurs, 0 bloqué', liste.resume.votants === 3 && liste.resume.coeurs === 7 && liste.resume.bloques === 0, liste.resume);
verifier('3 nouveaux aujourd\'hui', liste.resume.aujourdhui === 3, liste.resume);
const fiche = id => liste.votants.find(v => v.id === id);
verifier('Léa : 2 cœurs, premier et dernier datés', fiche(lea).coeurs === 2 && fiche(lea).premier > 0 && fiche(lea).dernier >= fiche(lea).premier, fiche(lea));
verifier('même adresse : même lettre pour Léa et Spam', fiche(lea).adresses.length === 1 && fiche(lea).adresses[0] === fiche(spam).adresses[0] && fiche(lea).memeAdresse === 2,
  [fiche(lea).adresses, fiche(spam).adresses]);
verifier('Tom seul sur son adresse : pas de lettre', fiche(tom).adresses.length === 0);
verifier('l\'empreinte d\'adresse ne sort pas', !JSON.stringify(liste).includes('"ip'));
const jourParis = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
verifier('votants par jour : 3 aujourd\'hui (heure de Paris)', liste.parJour.length === 1 && liste.parJour[0].jour === jourParis && liste.parJour[0].nouveaux === 3 && liste.parJour[0].total === 3, liste.parJour);
// Un votant venu hier : deux jours, cumulés.
const hier = randomUUID(), t = Math.floor(Date.now() / 1000) - 86400;
await sql(`INSERT INTO retro_coeurs (votant, affiche, ip, cree) VALUES ('${hier}', 'ep05', 'x', ${t})`);
const pj = (await admin('/api/votants')).data.parJour;
verifier('… un votant d\'hier : deux jours, le total cumule', pj.length === 2 && pj[0].nouveaux === 1 && pj[0].total === 1 && pj[1].nouveaux === 3 && pj[1].total === 4, pj);
await sql(`DELETE FROM retro_coeurs WHERE votant = '${hier}'`);
const det = (await admin('/api/votant?id=' + spam)).data;
verifier('fiche de Spam : ses 4 cœurs, nommés', det.coeurs.length === 4 && det.coeurs.some(c => c.affiche === 'ep33' && c.nom === 'Épisode 33') && !det.votant.bloque, det);
verifier('fiche d\'un inconnu (404)', (await admin('/api/votant?id=' + randomUUID())).status === 404);

/* ------------------------------------------------------------------ */
console.log('\nPrénom et contact');
const profil = (votant, corps) => appel(VOTES, '/api/profil', { corps: { votant, ...corps }, origine: ORIGINE, ip: '203.0.113.1' });
await profil(lea, { prenom: 'Léa', email: 'lea@example.org', reseau: 'instagram', pseudo: 'lea_62' });
await profil(spam, { prenom: '<b>Spam</b>' });
const lp = (await admin('/api/votants')).data;
const pl = lp.votants.find(v => v.id === lea);
verifier('la liste donne prénom, e-mail et pseudo', pl.prenom === 'Léa' && pl.email === 'lea@example.org' && pl.reseau === 'instagram' && pl.pseudo === 'lea_62' && pl.coeurs === 2, pl);
verifier('… et un votant sans prénom reste là', lp.votants.find(v => v.id === tom).prenom === null);
verifier('la fiche aussi', (await admin('/api/votant?id=' + lea)).data.votant.prenom === 'Léa');
verifier('sans session, rien ne sort (401)', (await appel(ADMIN, '/api/votants', { cookie: '' })).status === 401);

/* ------------------------------------------------------------------ */
console.log('\nRetirer et bloquer');
const s = await admin('/api/supprimer', { votants: [spam], bloquer: true });
verifier('4 cœurs retirés, 1 bloqué', s.status === 200 && s.data.coeurs === 4 && s.data.bloques === 1, s);
let rt = (await admin('/api/retro')).data;
verifier('les totaux sont recalculés (ép. 33 : 1, ép. 1 : 0)', rt.affiches.find(a => a.id === 'ep33').n === 1 && rt.affiches.find(a => a.id === 'ep01').n === 0, rt.affiches.slice(0, 3));
verifier('le bloqué ne peut plus poser de cœur (403)', (await coeur(spam, 'ep01', '203.0.113.1')).status === 403);
const l2 = (await admin('/api/votants')).data;
verifier('il reste dans la liste, marqué bloqué, sans cœur', l2.votants.some(v => v.id === spam && v.bloque && v.coeurs === 0) && l2.resume.bloques === 1 && l2.resume.votants === 2, l2.resume);
verifier('sa fiche se lit encore (bloqué, aucun cœur)', (await admin('/api/votant?id=' + spam)).data.votant.bloque === true);
verifier('… et son prénom est effacé', l2.votants.find(v => v.id === spam).prenom === null);
verifier('le bloquer deux fois ne compte pas deux fois', (await admin('/api/supprimer', { votants: [spam], bloquer: true })).data.bloques === 0);

const d = await admin('/api/supprimer', { votants: [lea, lea] });
verifier('retirer les cœurs de Léa, sans bloquer', d.data.coeurs === 2 && d.data.bloques === 0, d.data);
verifier('… elle n\'est plus dans la liste', !(await admin('/api/votants')).data.votants.some(v => v.id === lea));
verifier('… et sa page apprend qu\'elle n\'a plus rien', JSON.stringify((await appel(VOTES, '/api/moi', { corps: { votant: lea }, origine: ORIGINE })).data) === '{"coeurs":[],"profil":false}');
verifier('… elle peut revoter, et repart de zéro', (await coeur(lea, 'ep04', '203.0.113.1')).status === 200
  && (await admin('/api/votants')).data.votants.some(v => v.id === lea && v.coeurs === 1));
verifier('… sans son prénom ni son contact', (await admin('/api/votant?id=' + lea)).data.votant.prenom === null);
verifier('débloquer le spam', (await admin('/api/debloquer', { votant: spam })).status === 200);
verifier('… qui peut revoter', (await coeur(spam, 'ep01', '203.0.113.1')).status === 200);
verifier('débloquer un votant pas bloqué (404)', (await admin('/api/debloquer', { votant: randomUUID() })).status === 404);

/* ------------------------------------------------------------------ */
// DS-015 : la rétro 2026, ses cœurs et le bouton qui révèle le résultat.
console.log('\nRétro 2026');
await viderRetro();
const fan = randomUUID(), autre = randomUUID();
await coeur(fan, 'ep33', '203.0.113.7'); await coeur(fan, 'ldc2', '203.0.113.7'); await coeur(autre, 'ep33', '203.0.113.7');
verifier('sans session, la rétro est refusée (401)', (await appel(ADMIN, '/api/retro', { cookie: '' })).status === 401);
verifier('sans session, la révélation aussi (401)', (await appel(ADMIN, '/api/retro/etat', { corps: { etat: 'revele' }, origine: ADMIN, cookie: '' })).status === 401);
rt = (await admin('/api/retro')).data;
verifier('avant la révélation, le back-office voit les totaux', rt.etat === 'ouvert' && rt.coeurs === 3 && rt.votants === 2 && rt.affiches.length === 50
  && rt.affiches[0].id === 'ep33' && rt.affiches[0].n === 2 && rt.affiches[0].nom === 'Épisode 33' && rt.affiches[1].nom === 'Ligue des champions · J2', rt);
const e33 = rt.affiches[0], ldc2 = rt.affiches[1];
verifier('… avec le titre, le match et la date de l\'émission (DS-041)', e33.titre === 'GOAT !' && e33.match === 'ESTAC vs RC Lens' && e33.date === '2026-10-19' && ldc2.titre === 'Ligue des champions · J2', e33);
verifier('… toutes les affiches ont leur émission', rt.affiches.every(a => a.date && a.match && a.titre));
verifier('… les cœurs par jour (heure de Paris) et les adresses différentes', JSON.stringify(e33.jours) === JSON.stringify({ [jourParis]: 2 }) && e33.adresses === 1 && ldc2.adresses === 1, e33);
verifier('… sans l\'empreinte des adresses', !JSON.stringify(rt).includes('"ip'));
await coeur(autre, 'ldc6', '203.0.113.7'); await coeur(autre, 'ep02', '203.0.113.7');
verifier('… à égalité, la plus ancienne d\'abord, comme la page publique', (await admin('/api/retro')).data.affiches.slice(1, 4).map(a => a.id).join() === 'ep02,ldc2,ldc6');
await coeur(autre, 'ldc6', '203.0.113.7', false); await coeur(autre, 'ep02', '203.0.113.7', false);
verifier('… le public, non', !('coeurs' in (await appel(VOTES, '/api/retro')).data));
verifier('révélation depuis un autre site refusée (403)', (await admin('/api/retro/etat', { etat: 'revele' }, { origine: 'https://pirate.example' })).status === 403);
for (const etat of ['oui', 'toString', true, undefined]) verifier(`état ${etat} refusé (400)`, (await admin('/api/retro/etat', { etat })).status === 400);
// DS-044 : clore fige le classement sans rien montrer au public ; révéler le montre, à l'identique.
const chiffres = async () => JSON.stringify((await admin('/api/retro')).data.affiches.map(a => [a.id, a.n]));
const cl = await admin('/api/retro/etat', { etat: 'clos' });
verifier('Clore le vote', cl.status === 200 && cl.data.etat === 'clos' && (await admin('/api/retro')).data.etat === 'clos', cl);
const presente = await chiffres();
verifier('… la page publique sait que le vote est clos, sans les totaux', JSON.stringify((await appel(VOTES, '/api/retro')).data) === '{"revelation":false,"clos":true}');
verifier('… plus aucun cœur accepté (409)', (await coeur(randomUUID(), 'ep01', '203.0.113.7')).status === 409);
const rv = await admin('/api/retro/etat', { etat: 'revele' });
verifier('Révéler le résultat', rv.status === 200 && rv.data.etat === 'revele' && (await admin('/api/retro')).data.etat === 'revele', rv);
verifier('… le classement est celui d\'avant la révélation', await chiffres() === presente);
const pub = (await appel(VOTES, '/api/retro')).data;
verifier('… la page publique voit le résultat', pub.revelation === true && pub.coeurs.ep33 === 2 && pub.coeurs.ldc2 === 1, pub);
verifier('… et le vote est clos (409)', (await coeur(randomUUID(), 'ep01', '203.0.113.7')).status === 409);
await admin('/api/retro/etat', { etat: 'ouvert' });
verifier('Rouvrir le vote : la page cache de nouveau le résultat', JSON.stringify((await appel(VOTES, '/api/retro')).data) === '{"revelation":false,"clos":false}');
verifier('… et les cœurs sont de nouveau acceptés', (await coeur(randomUUID(), 'ep01', '203.0.113.7')).status === 200);

/* ------------------------------------------------------------------ */
// Les vidéos de la chaîne (src/youtube.js), que la page de la rétro reçoit par /api/videos.
console.log('\nVidéos de la chaîne');
const FLUX = `<?xml version="1.0"?><feed xmlns:yt="http://www.youtube.com/xml/schemas/2015">
 <entry><id>yt:video:arB1ACE1IRw</id><yt:videoId>arB1ACE1IRw</yt:videoId>
  <title>Débrief RC Lens - Bodo Glimt (4-0) : Nos réactions &amp; &quot;plus&quot; &#39;!&#39; &amp;lt;b&amp;gt;</title>
  <published>2026-12-10T21:00:00+00:00</published></entry>
 <entry><yt:videoId>pas un id !</yt:videoId><title>refusée</title></entry>
 <entry><yt:videoId>ShortShort1</yt:videoId><title>Un extrait</title><link rel="alternate" href="https://www.youtube.com/shorts/ShortShort1"/></entry>
 <entry><yt:videoId>-D2MEFrk9KM</yt:videoId><title>Débrief RC Lens - Le Havre AC</title><published>pas une date</published></entry>
</feed>`;
const lues = lireFlux(FLUX);
verifier('le flux se lit : 2 vidéos, l\'identifiant bizarre et le Short écartés', lues.length === 2 && lues[0].id === 'arB1ACE1IRw' && lues[1].id === '-D2MEFrk9KM', lues);
verifier('… titre décodé une seule fois (« &amp;lt; » reste du texte)', lues[0].titre === 'Débrief RC Lens - Bodo Glimt (4-0) : Nos réactions & "plus" \'!\' &lt;b&gt;', lues[0].titre);
verifier('… lien, vignette et date', lues[0].lien === 'https://www.youtube.com/watch?v=arB1ACE1IRw' && lues[0].vignette === 'https://i.ytimg.com/vi/arB1ACE1IRw/mqdefault.jpg'
  && lues[0].publiee === Date.parse('2026-12-10T21:00:00Z') / 1000 && lues[1].publiee === null, lues);
verifier('lire l\'identifiant d\'un lien YouTube, sous toutes ses formes', idVideo('https://www.youtube.com/watch?v=arB1ACE1IRw&t=3') === 'arB1ACE1IRw'
  && idVideo('https://youtu.be/arB1ACE1IRw') === 'arB1ACE1IRw' && idVideo('https://m.youtube.com/live/arB1ACE1IRw?si=x') === 'arB1ACE1IRw'
  && idVideo('https://open.spotify.com/episode/x') === null && idVideo('pas un lien') === null);

await viderRetro();
console.log(`\n${ok} vérifications réussies, ${ko} en échec.`);
process.exit(ko ? 1 : 0);
