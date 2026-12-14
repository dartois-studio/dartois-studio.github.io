// Essai du programme des votes sur l'ordinateur, contre « npm run dev » (http://127.0.0.1:8787).
// Depuis DS-019 (lot L-racing-club-vote-coeurs), les ♥ sont le seul vote : cet essai vérifie que les duels, le podium
// et les Racing Awards sont fermés sans que leurs votes quittent la base, et la porte commune (origine, demandes
// mal formées). Les cœurs eux-mêmes : npm run retro:essai. Ne touche que la base d'essai LOCALE.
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

async function api(chemin, { methode = 'GET', corps, origine = ORIGINE, brut } = {}) {
  const h = {};
  if (origine) h.Origin = origine;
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

/* ------------------------------------------------------------------ */
console.log('\nDuels, podium et Racing Awards fermés (DS-019)');
// Un ancien vote de duel, comme ceux de la base en ligne : il doit rester en base.
const ancien = randomUUID();
await sql(`INSERT INTO votants (id, pseudo, ip, cree) VALUES ('${ancien}', 'Ancien', 'x', 0);
           INSERT INTO duels (votant, gauche, droite, gagnant, paire, ip, cree) VALUES ('${ancien}', 'ep04', 'ep06', 'ep04', 'ep04|ep06', 'x', 0)`);
const avant = (await sql('SELECT COUNT(*) AS c FROM duels'))[0].c;
verifier('GET /api/etat : 404', (await api('/api/etat')).status === 404);
const corpsDuel = { votant: randomUUID(), pseudo: 'Testeur', gauche: 'ep04', droite: 'ep06', resultat: 'gauche' };
verifier('POST /api/duel : 404', (await api('/api/duel', { methode: 'POST', corps: corpsDuel })).status === 404);
verifier('POST /api/prix : 404', (await api('/api/prix', { methode: 'POST', corps: { votant: randomUUID(), pseudo: 'Testeur', choix: { or: 'ep04' } } })).status === 404);
const img = (await sql('SELECT nom FROM images LIMIT 1'))[0];
verifier('GET /img/… (images des miniatures) : 404', (await api('/img/' + (img ? img.nom : 'ep04-00000000.webp'))).status === 404);
verifier('les anciens votes restent en base', (await sql('SELECT COUNT(*) AS c FROM duels'))[0].c === avant && avant >= 1);
await sql(`DELETE FROM duels WHERE votant = '${ancien}'; DELETE FROM votants WHERE id = '${ancien}'`);

/* ------------------------------------------------------------------ */
console.log('\nOrigine des demandes');
verifier('cœur sans origine refusé (403)', (await api('/api/coeur', { methode: 'POST', corps: {}, origine: null })).status === 403);
verifier('cœur depuis un autre site refusé (403)', (await api('/api/coeur', { methode: 'POST', corps: {}, origine: 'https://pirate.example' })).status === 403);
const pre = await api('/api/coeur', { methode: 'OPTIONS' });
verifier('page autorisée : demande préalable acceptée', pre.status === 204 && pre.headers.get('access-control-allow-origin') === ORIGINE, pre.status);
const autre = await api('/api/retro', { origine: 'https://pirate.example' });
verifier('lecture depuis un autre site : pas d\'en-tête CORS', autre.status === 200 && !autre.headers.get('access-control-allow-origin'));

/* ------------------------------------------------------------------ */
console.log('\nDemandes invalides');
verifier('demande illisible (400)', (await api('/api/coeur', { methode: 'POST', brut: '{pas du json' })).status === 400);
verifier('demande en tableau (400)', (await api('/api/coeur', { methode: 'POST', brut: '[1,2]' })).status === 400);
verifier('demande trop longue (413)', (await api('/api/coeur', { methode: 'POST', brut: JSON.stringify({ x: 'y'.repeat(3000) }) })).status === 413);
verifier('adresse inconnue (404)', (await api('/api/rien')).status === 404);
verifier('mauvaise méthode (404)', (await api('/api/retro', { methode: 'POST', corps: {} })).status === 404);

/* ------------------------------------------------------------------ */
// Les vidéos de la chaîne : identifiants vérifiés, liens et vignettes fabriqués ici, jamais repris du flux.
console.log('\nVidéos de la chaîne');
const v = await api('/api/videos');
verifier('GET /api/videos répond, 2 vidéos au plus', v.status === 200 && Array.isArray(v.data.videos) && v.data.videos.length <= 2, v);
verifier('… liens et vignettes en https sur YouTube', v.data.videos.every(x => /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/.test(x.lien)
  && /^https:\/\/i\.ytimg\.com\/vi\/[A-Za-z0-9_-]{11}\/mqdefault\.jpg$/.test(x.vignette)), v.data.videos);
if (!v.data.videos.length) console.log('    (YouTube injoignable : la page garde ses vidéos écrites en dur)');

console.log(`\n${ok} vérifications réussies, ${ko} en échec.`);
process.exit(ko ? 1 : 0);
