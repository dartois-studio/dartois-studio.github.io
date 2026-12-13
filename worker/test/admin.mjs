// Essai du back-office sur l'ordinateur, contre « npm run dev » (votes, port 8787) et
// « npm run admin:dev » (back-office, port 8788), qui partagent la base d'essai LOCALE.
// Vide cette base avant et après. Usage : npm run admin:essai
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
const duel = (votant, pseudo, gauche, droite, resultat, ip) =>
  appel(VOTES, '/api/duel', { corps: { votant, pseudo, gauche, droite, resultat }, origine: ORIGINE, ip });
const prix = (votant, pseudo, choix, ip) => appel(VOTES, '/api/prix', { corps: { votant, pseudo, choix }, origine: ORIGINE, ip });
const etat = async () => (await appel(VOTES, '/api/etat')).data;

const BASE_ID = readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8').match(/^database_id\s*=\s*"([^"]+)"/m)[1];
async function sql(commandes) {
  const batch = commandes.split(';').map(s => s.trim()).filter(Boolean).map(sql => ({ sql }));
  const r = await fetch(`${VOTES}/cdn-cgi/local/explorer/api/d1/database/${BASE_ID}/raw`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ batch }) });
  const j = await r.json();
  if (!j.success) throw new Error('requête refusée : ' + JSON.stringify(j.errors));
}
const viderVotes = () => sql('DELETE FROM duels; DELETE FROM choix; DELETE FROM palmares; DELETE FROM scores; DELETE FROM votants; DELETE FROM essais_connexion;');
// Le championnat et les prix, sous une forme comparable
const photo = e => JSON.stringify({ m: e.miniatures.filter(m => m.J).map(m => [m.id, m.J, m.V, m.N, m.D, m.X]), a: e.awards });

/* ------------------------------------------------------------------ */
// Décision du 12/12/2026 : un mot de passe (secret MOT_DE_PASSE) au lieu de Cloudflare Access.
console.log('\nConnexion');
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
verifier('sans session, les images du back-office aussi (401)', (await fetch(ADMIN + '/img/nimporte.webp')).status === 401);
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
await viderVotes();
const page = await fetch(ADMIN + '/', { headers: { Cookie: SESSION } });
verifier('la page du back-office s\'ouvre', page.status === 200 && /Qui a voté/.test(await page.text()));
verifier('suppression sans origine refusée (403)', (await admin('/api/supprimer', { votants: [] }, { origine: null })).status === 403);
verifier('suppression depuis un autre site refusée (403)', (await admin('/api/supprimer', { votants: [] }, { origine: 'https://pirate.example' })).status === 403);
verifier('suppression envoyée comme formulaire refusée (415)', (await admin('/api/supprimer', { votants: [] }, { type: 'text/plain' })).status === 415);
verifier('identifiant invalide (400)', (await admin('/api/supprimer', { votants: ['pas-un-uuid'] })).status === 400);
verifier('plus de 100 votants à la fois (400)', (await admin('/api/supprimer', { votants: Array.from({ length: 101 }, randomUUID) })).status === 400);

/* ------------------------------------------------------------------ */
console.log('\nQui a voté');
const lea = randomUUID(), spam = randomUUID(), tom = randomUUID();
await duel(lea, 'Léa', 'ep04', 'ep06', 'gauche', '203.0.113.1');
await duel(lea, 'Léa', 'ep07', 'ep08', 'nul', '203.0.113.1');
await prix(lea, 'Léa', { or: 'ep04', image: 'ep06' }, '203.0.113.1');
for (const [g, d] of [['ep06', 'ep04'], ['ep06', 'ep07'], ['ep06', 'ep08']]) await duel(spam, '<b>Spam</b>', g, d, 'gauche', '203.0.113.1');
await prix(spam, '<b>Spam</b>', { or: 'ep06', image: 'ep06', drole: 'ep06' }, '203.0.113.1');
await duel(tom, 'Tom', 'ep09', 'ep10', 'droite', '203.0.113.2');
const liste = (await admin('/api/votants')).data;
verifier('3 votants, 6 duels, 2 podiums', liste.resume.votants === 3 && liste.resume.duels === 6 && liste.resume.podiums === 2, liste.resume);
const fiche = id => liste.votants.find(v => v.id === id);
verifier('Léa : 2 duels, 2 choix', fiche(lea).duels === 2 && fiche(lea).choix === 2, fiche(lea));
verifier('le pseudo revient tel qu\'écrit (échappé par la page)', fiche(spam).pseudo === '<b>Spam</b>');
verifier('même adresse : même lettre pour Léa et Spam', fiche(lea).adresse && fiche(lea).adresse === fiche(spam).adresse, [fiche(lea).adresse, fiche(spam).adresse]);
verifier('Tom seul sur son adresse : pas de lettre', fiche(tom).adresse === null);
verifier('l\'empreinte d\'adresse ne sort pas', !liste.votants.some(v => 'ip' in v));
verifier('recherche d\'un pseudo (« lé »)', (await admin('/api/votants?q=l%C3%A9')).data.votants.map(v => v.id).join() === lea);
verifier('recherche avec % : pas un joker', (await admin('/api/votants?q=%25')).data.votants.length === 0);
const det = (await admin('/api/votant?id=' + spam)).data;
verifier('fiche de Spam : 3 duels gagnés par l\'ép. 6, 3 choix', det.duels.length === 3 && det.duels.every(d => d.resultat === 'gauche' && d.gauche === 6) && det.choix.length === 3, det);
verifier('… chaque choix avec le titre et l\'image de sa miniature (null sans image)', det.choix.every(c => c.ep === 6 && c.titre && 'image' in c && (c.image === null || /^ep06-[0-9a-f]{8}\.webp$/.test(c.image))), det.choix);
verifier('fiche d\'un inconnu (404)', (await admin('/api/votant?id=' + randomUUID())).status === 404);

/* ------------------------------------------------------------------ */
console.log('\nRecalcul');
const avant = await etat();
const vide = await admin('/api/supprimer', { votants: [randomUUID()] });
verifier('supprimer un votant sans vote : rien de retiré', vide.status === 200 && vide.data.duels === 0 && vide.data.choix === 0, vide);
verifier('… et le recalcul retrouve exactement les mêmes compteurs', photo(await etat()) === photo(avant));
// Un exploit gardé : le recalcul le recompte tel quel.
await sql(`UPDATE duels SET exploit = 1 WHERE votant = '${tom}'; UPDATE scores SET x = 1 WHERE miniature = 'ep10'`);
await admin('/api/supprimer', { votants: [randomUUID()] });
verifier('un exploit gardé est recompté', (await etat()).miniatures.find(m => m.id === 'ep10').X === 1);

/* ------------------------------------------------------------------ */
console.log('\nSupprimer un spam');
const s = await admin('/api/supprimer', { votants: [spam], bloquer: true });
verifier('3 duels et 3 choix retirés, 1 bloqué', s.status === 200 && s.data.duels === 3 && s.data.choix === 3 && s.data.bloques === 1, s);
const apres = await etat();
const m = id => apres.miniatures.find(x => x.id === id);
verifier('ép. 6 : il ne lui reste que la défaite contre Léa', m('ep06').J === 1 && m('ep06').V === 0 && m('ep06').D === 1, m('ep06'));
verifier('ép. 4 : sa victoire est gardée', m('ep04').J === 1 && m('ep04').V === 1, m('ep04'));
verifier('ép. 7 et 8 : seul le nul reste', m('ep07').J === 1 && m('ep07').N === 1 && m('ep08').J === 1 && m('ep08').N === 1, [m('ep07'), m('ep08')]);
verifier('prix : la plus drôle n\'a plus de voix', !apres.awards.drole, apres.awards.drole);
verifier('prix : l\'image de Léa reste (ép. 6, 1 voix)', apres.awards.image?.length === 1 && apres.awards.image[0].id === 'ep06' && apres.awards.image[0].voix === 1, apres.awards.image);
verifier('le bloqué ne peut plus voter (403)', (await duel(spam, 'Spam', 'ep11', 'ep13', 'gauche', '203.0.113.1')).status === 403);
const l2 = (await admin('/api/votants')).data;
verifier('il reste dans la liste, marqué bloqué, sans vote', l2.votants.some(v => v.id === spam && v.bloque && v.duels === 0 && v.choix === 0) && l2.resume.bloques === 1);

/* ------------------------------------------------------------------ */
console.log('\nSupprimer un votant (sans bloquer), débloquer');
const d = await admin('/api/supprimer', { votants: [lea, lea] });
verifier('votant supprimé avec ses votes, pas bloqué', d.data.duels === 2 && d.data.choix === 2 && d.data.bloques === 0 && d.data.effaces === 1, d.data);
const l3 = (await admin('/api/votants')).data;
verifier('… il n\'est plus dans la liste', !l3.votants.some(v => v.id === lea) && l3.resume.votants === 2, l3.resume);
verifier('… sa fiche n\'existe plus (404)', (await admin('/api/votant?id=' + lea)).status === 404);
verifier('il peut revoter, et repart de zéro', (await duel(lea, 'Léa', 'ep04', 'ep06', 'gauche', '203.0.113.1')).status === 200
  && (await admin('/api/votants')).data.votants.some(v => v.id === lea && v.duels === 1 && v.choix === 0));
verifier('débloquer le spam', (await admin('/api/debloquer', { votant: spam })).status === 200);
verifier('… qui peut revoter', (await duel(spam, 'Spam', 'ep11', 'ep13', 'gauche', '203.0.113.1')).status === 200);
verifier('débloquer un inconnu (404)', (await admin('/api/debloquer', { votant: randomUUID() })).status === 404);

/* ------------------------------------------------------------------ */
// DS-010 : les miniatures. Une vraie image de la maquette sert d'image envoyée.
console.log('\nMiniatures');
const WEBP = readFileSync(new URL('../../maquettes/racing-club/miniatures/Youtube_Thumbnail_Ep41.webp', import.meta.url));
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0, 0, 0, 0, 0]);
async function formulaire(chemin, champs, { origine = ADMIN } = {}) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(champs)) Buffer.isBuffer(v) ? fd.append(k, new Blob([v]), 'image.webp') : fd.append(k, v);
  const h = origine ? { Origin: origine, Cookie: SESSION } : { Cookie: SESSION };
  const r = await fetch(ADMIN + chemin, { method: 'POST', headers: h, body: fd });
  let data = null; try { data = await r.json(); } catch { /* */ }
  return { status: r.status, data };
}
const viderAjouts = () => sql(`DELETE FROM images WHERE miniature IN (SELECT id FROM miniatures WHERE ep >= 900);
                               DELETE FROM miniatures WHERE ep >= 900; UPDATE miniatures SET active = 1 WHERE id = 'ep06'`);
await viderAjouts();
const minis = async () => (await admin('/api/miniatures')).data;
const m0 = await minis();
verifier('la liste des miniatures se lit (36, toutes dans le site)', m0.miniatures.length === 36 && m0.miniatures.every(m => m.active), m0.miniatures.length);

const ajout = c => formulaire('/api/miniature/ajouter', { ep: '901', titre: 'Le grand test', lien: '', image: WEBP, ...c });
verifier('ajout sans origine refusé (403)', (await formulaire('/api/miniature/ajouter', { ep: '901', titre: 'x', image: WEBP }, { origine: null })).status === 403);
verifier('ajout depuis un autre site refusé (403)', (await formulaire('/api/miniature/ajouter', { ep: '901', titre: 'x', image: WEBP }, { origine: 'https://pirate.example' })).status === 403);
verifier('ajout envoyé en JSON refusé (415)', (await admin('/api/miniature/ajouter', { ep: 901 })).status === 415);
verifier('image PNG refusée (415)', (await ajout({ image: PNG })).status === 415);
verifier('image manquante (400)', (await formulaire('/api/miniature/ajouter', { ep: '901', titre: 'x' })).status === 400);
verifier('image trop lourde (413)', (await ajout({ image: Buffer.concat([WEBP, Buffer.alloc(600 * 1024)]) })).status === 413);
verifier('numéro déjà pris (409)', (await ajout({ ep: '4' })).status === 409);
verifier('numéro invalide (400)', (await ajout({ ep: '0' })).status === 400 && (await ajout({ ep: 'douze' })).status === 400);
verifier('titre vide (400)', (await ajout({ titre: '   ' })).status === 400);
verifier('lien http:// ou javascript: refusé (400)', (await ajout({ lien: 'http://youtu.be/x' })).status === 400 && (await ajout({ lien: 'javascript:alert(1)' })).status === 400);
verifier('rien d\'ajouté par les refus', (await minis()).miniatures.length === 36);

const a = await ajout({ lien: 'https://www.youtube.com/watch?v=abc' });
verifier('ajout de l\'épisode 901', a.status === 200 && a.data.id === 'ep901' && /^ep901-[0-9a-f]{8}\.webp$/.test(a.data.image), a);
const m1 = await minis();
const neuve = m1.miniatures.find(m => m.id === 'ep901');
verifier('… en tête de liste, dans le site, avec son lien et son image', m1.miniatures[0].id === 'ep901' && neuve.active && neuve.lien === 'https://www.youtube.com/watch?v=abc' && neuve.image === a.data.image, neuve);
verifier('… et c\'est la « Nouvelle »', m1.nouvelle === 'ep901', m1.nouvelle);
const e1 = await etat();
verifier('la page la reçoit (/api/etat)', e1.miniatures.some(m => m.id === 'ep901' && m.image === a.data.image && m.titre === 'Le grand test'));
const im = await fetch(VOTES + '/img/' + a.data.image);
const octets = Buffer.from(await im.arrayBuffer());
verifier('le programme des votes sert l\'image, à l\'octet près', im.status === 200 && im.headers.get('content-type') === 'image/webp' && octets.equals(WEBP));
verifier('… gardée un an par le navigateur', /max-age=31536000/.test(im.headers.get('cache-control') || ''));
verifier('… et recopiable dans l\'image à partager (CORS « * », DS-011)', im.headers.get('access-control-allow-origin') === '*');
verifier('le back-office la sert aussi (vignettes)', (await fetch(ADMIN + '/img/' + a.data.image, { headers: { Cookie: SESSION } })).status === 200);
verifier('nom d\'image inconnu ou bizarre : 404', (await fetch(VOTES + '/img/ep901-00000000.webp')).status === 404 && (await fetch(VOTES + '/img/..%2Fwrangler.toml')).status === 404);
verifier('deuxième ajout du même numéro refusé (409)', (await ajout({})).status === 409);

const mod = c => admin('/api/miniature/modifier', { id: 'ep901', ...c });
verifier('changer titre et lien', (await mod({ titre: '  Titre   corrigé ', lien: 'https://open.spotify.com/episode/x' })).status === 200);
let n = (await minis()).miniatures.find(m => m.id === 'ep901');
verifier('… titre nettoyé, lien gardé', n.titre === 'Titre corrigé' && n.lien === 'https://open.spotify.com/episode/x', n);
verifier('effacer le lien', (await mod({ lien: '' })).status === 200 && (await minis()).miniatures.find(m => m.id === 'ep901').lien === null);
verifier('changer le numéro (901 → 902)', (await mod({ ep: 902 })).status === 200 && (await etat()).miniatures.find(m => m.id === 'ep901').ep === 902);
verifier('vers un numéro déjà pris (409)', (await mod({ ep: 4 })).status === 409);
verifier('miniature inconnue (404) ou invalide (400)', (await admin('/api/miniature/modifier', { id: 'ep777', titre: 'x' })).status === 404
  && (await admin('/api/miniature/modifier', { id: "ep4'; --", titre: 'x' })).status === 400);
verifier('rien à modifier (400)', (await mod({})).status === 400);
verifier('active doit être oui ou non (400)', (await mod({ active: 'non' })).status === 400);
verifier('retirer du site', (await mod({ active: false })).status === 200);
verifier('… la page ne la reçoit plus', !(await etat()).miniatures.some(m => m.id === 'ep901'));
verifier('… la « Nouvelle » redevient la précédente', (await minis()).nouvelle !== 'ep901');
verifier('la remettre', (await mod({ active: true })).status === 200 && (await etat()).miniatures.some(m => m.id === 'ep901'));

const r = await formulaire('/api/miniature/image', { id: 'ep901', image: WEBP });
verifier('changer l\'image : nom neuf', r.status === 200 && r.data.image !== a.data.image, r);
verifier('… l\'ancienne est effacée (404)', (await fetch(VOTES + '/img/' + a.data.image)).status === 404);
verifier('… la nouvelle est servie', (await fetch(VOTES + '/img/' + r.data.image)).status === 200);
verifier('changer l\'image d\'une inconnue (404)', (await formulaire('/api/miniature/image', { id: 'ep777', image: WEBP })).status === 404);

// Une miniature de départ, sans image dans la base tant que l'import groupé n'est pas fait.
const sansImage = (await minis()).miniatures.find(m => m.id === 'ep06');
if (!sansImage.image) {
  verifier('une miniature de départ est « sans image »', sansImage.image === null);
  await admin('/api/miniature/modifier', { id: 'ep06', active: false });
  verifier('sans image, on ne la remet pas dans le site (409)', (await admin('/api/miniature/modifier', { id: 'ep06', active: true })).status === 409);
}
await sql(`UPDATE miniatures SET active = 0 WHERE ep < 900 AND id <> 'ep04'`);
await sql(`UPDATE miniatures SET active = 0 WHERE id = 'ep901'`);
verifier('jamais moins de 2 miniatures dans le site (409)', (await admin('/api/miniature/modifier', { id: 'ep04', active: false })).status === 409);
await sql(`UPDATE miniatures SET active = 1`);

await viderAjouts();
verifier('base d\'essai remise comme avant', (await minis()).miniatures.length === 36);

/* ------------------------------------------------------------------ */
// Les dernières vidéos de la chaîne, pour relier une miniature à son épisode (src/youtube.js).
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
verifier('sans session, les vidéos sont refusées (401)', (await appel(ADMIN, '/api/youtube', { cookie: '' })).status === 401);
const yt = await admin('/api/youtube');
if (yt.status === 200) {
  verifier('les vraies vidéos de la chaîne arrivent', Array.isArray(yt.data.videos) && yt.data.videos.length > 0
    && yt.data.videos.every(v => /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/.test(v.lien) && v.titre), yt.data.videos?.slice(0, 2));
  console.log(`    (${yt.data.videos.length} vidéos, Shorts écartés)`);
} else {
  verifier('YouTube injoignable : 502 avec un message, pas une erreur interne', yt.status === 502 && /YouTube/.test(yt.data?.erreur), yt);
}

/* ------------------------------------------------------------------ */
// DS-015 : la rétro 2026, ses cœurs et le bouton qui révèle le résultat.
console.log('\nRétro 2026');
const viderRetro = () => sql(`DELETE FROM retro_coeurs; DELETE FROM retro_totaux; DELETE FROM retro_envois;
                              UPDATE reglages SET valeur = 'non' WHERE cle = 'retro_revelation'`);
await viderRetro();
const coeur = (votant, affiche, oui = true) => appel(VOTES, '/api/coeur', { corps: { votant, affiche, coeur: oui }, origine: ORIGINE, ip: '203.0.113.7' });
// fan joue aussi aux duels : c'est ainsi qu'il apparaît dans l'onglet Votants, d'où on peut le bloquer (la page
// de la rétro reprend l'identifiant des duels). Un votant qui n'a posé que des cœurs n'y figure pas.
const fan = randomUUID(), autre = randomUUID();
const deux = (await etat()).miniatures.slice(0, 2).map(m => m.id);
await duel(fan, 'Fan', deux[0], deux[1], 'gauche', '203.0.113.7');
await coeur(fan, 'ep33'); await coeur(fan, 'ldc2'); await coeur(autre, 'ep33');
verifier('sans session, la rétro est refusée (401)', (await appel(ADMIN, '/api/retro', { cookie: '' })).status === 401);
verifier('sans session, la révélation aussi (401)', (await appel(ADMIN, '/api/retro/revelation', { corps: { revelation: true }, origine: ADMIN, cookie: '' })).status === 401);
let rt = (await admin('/api/retro')).data;
verifier('avant la révélation, le back-office voit les totaux', rt.revelation === false && rt.coeurs === 3 && rt.votants === 2 && rt.affiches.length === 47
  && rt.affiches[0].id === 'ep33' && rt.affiches[0].n === 2 && rt.affiches[0].nom === 'Épisode 33' && rt.affiches[1].nom === 'Ligue des champions · J2', rt);
verifier('… le public, non', (await appel(VOTES, '/api/retro')).data.revelation === false && !('coeurs' in (await appel(VOTES, '/api/retro')).data));
verifier('révélation depuis un autre site refusée (403)', (await admin('/api/retro/revelation', { revelation: true }, { origine: 'https://pirate.example' })).status === 403);
verifier('révélation mal formée refusée (400)', (await admin('/api/retro/revelation', { revelation: 'oui' })).status === 400);
let rv = await admin('/api/retro/revelation', { revelation: true });
verifier('Révéler le résultat', rv.status === 200 && rv.data.revelation === true, rv);
const pub = (await appel(VOTES, '/api/retro')).data;
verifier('… la page publique voit le résultat', pub.revelation === true && pub.coeurs.ep33 === 2 && pub.coeurs.ldc2 === 1, pub);
verifier('… et le vote est clos (409)', (await coeur(randomUUID(), 'ep01')).status === 409);
await admin('/api/retro/revelation', { revelation: false });
verifier('Revenir au vote : la page cache de nouveau le résultat', (await appel(VOTES, '/api/retro')).data.revelation === false);
const sup = await admin('/api/supprimer', { votants: [fan], bloquer: true });
verifier('bloquer un votant retire ses cœurs et recalcule les totaux', sup.status === 200 && sup.data.coeurs === 2, sup);
rt = (await admin('/api/retro')).data;
verifier('… il ne reste que le cœur de l\'autre', rt.coeurs === 1 && rt.affiches[0].id === 'ep33' && rt.affiches[0].n === 1 && rt.affiches.find(a => a.id === 'ldc2').n === 0, rt.affiches.slice(0, 3));
verifier('… et le votant bloqué ne peut plus en poser (403)', (await coeur(fan, 'ep01')).status === 403);
await viderRetro();

console.log('\nL\'écran d\'arrivée du site (DS-016)');
await sql("DELETE FROM reglages WHERE cle = 'site_arrivee'");
verifier('sans réglage, le site s\'ouvre sur la rétro', (await appel(VOTES, '/api/retro')).data.arrivee === 'retro' && (await admin('/api/retro')).data.arrivee === 'retro');
verifier('sans session, la bascule est refusée (401)', (await appel(ADMIN, '/api/site/arrivee', { corps: { arrivee: 'duels' }, origine: ADMIN, cookie: '' })).status === 401);
verifier('bascule depuis un autre site refusée (403)', (await admin('/api/site/arrivee', { arrivee: 'duels' }, { origine: 'https://pirate.example' })).status === 403);
verifier('écran inconnu refusé (400)', (await admin('/api/site/arrivee', { arrivee: 'accueil' })).status === 400);
let ar = await admin('/api/site/arrivee', { arrivee: 'duels' });
verifier('bascule sur les duels', ar.status === 200 && ar.data.arrivee === 'duels', ar);
verifier('… la page publique le lit', (await appel(VOTES, '/api/retro')).data.arrivee === 'duels');
await admin('/api/site/arrivee', { arrivee: 'retro' });
verifier('… et revient sur la rétro', (await appel(VOTES, '/api/retro')).data.arrivee === 'retro');
await sql("DELETE FROM reglages WHERE cle = 'site_arrivee'");

await viderVotes();
console.log(`\n${ok} vérifications réussies, ${ko} en échec.`);
process.exit(ko ? 1 : 0);
