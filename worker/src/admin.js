// Back-office du Racing Club Podcast — Cloudflare Workers + D1 (même base que le programme des votes).
// Lot L-racing-club-podcast, DS-009 : voir qui a voté (pseudo, dates, votes) et supprimer spams et doublons.
//
//   GET  /                 la page du back-office (src/admin.html)
//   GET  /api/votants      résumé et votants (les 500 plus récents ; ?q= cherche un pseudo)
//   GET  /api/votant?id=   les duels et les choix d'un votant
//   POST /api/supprimer    { votants: [id, …], bloquer: true|false } : retire leurs votes, recalcule
//   POST /api/debloquer    { votant }
//
// Réservé à Guillaume par Cloudflare Access (code reçu par e-mail, décision du 11/12/2026), posé devant
// TOUTE l'adresse de ce programme. Un programme à part du programme des votes : ainsi la page publique
// n'est jamais derrière Access. En plus, chaque demande doit porter le jeton signé par Access
// (Cf-Access-Jwt-Assertion), vérifié ici : sans réglage Access (ACCESS_EQUIPE, ACCESS_AUD), tout est refusé.

import PAGE from './admin.html';
import { recalculer } from './compteurs.js';
import { verifierJeton } from './acces.js';

const SUPPRESSION_MAX = 100;   // votants retirés en une fois (limite des paramètres d'une requête D1)

class Refus extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      await verifierAcces(req, env, url);
      if (req.method === 'POST' && req.headers.get('Origin') !== url.origin) throw new Refus(403, 'origine refusée');
      if (url.pathname === '/' && req.method === 'GET') {
        return new Response(PAGE, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
      }
      if (url.pathname === '/api/votants' && req.method === 'GET') return json(await votants(env, url.searchParams.get('q')));
      if (url.pathname === '/api/votant' && req.method === 'GET') return json(await votant(env, url.searchParams.get('id')));
      if (url.pathname === '/api/supprimer' && req.method === 'POST') return json(await supprimer(env, await lireCorps(req)));
      if (url.pathname === '/api/debloquer' && req.method === 'POST') return json(await debloquer(env, await lireCorps(req)));
      throw new Refus(404, 'introuvable');
    } catch (e) {
      if (e instanceof Refus) return json({ erreur: e.message }, e.status);
      console.error(e);
      return json({ erreur: 'erreur interne' }, 500);
    }
  },
};

/* ---------- Lire ---------- */

async function votants(env, q) {
  const cherche = typeof q === 'string' && q.trim() ? `%${q.trim().slice(0, 40).replace(/[\\%_]/g, c => '\\' + c)}%` : null;
  const [resume, liste] = await env.DB.batch([
    env.DB.prepare(`SELECT (SELECT COUNT(*) FROM votants) AS votants,
                           (SELECT COUNT(*) FROM votants WHERE bloque = 1) AS bloques,
                           (SELECT COUNT(*) FROM duels) AS duels,
                           (SELECT COUNT(DISTINCT votant) FROM choix) AS podiums`),
    env.DB.prepare(`SELECT v.id, v.pseudo, v.ip, v.cree, v.bloque,
                           (SELECT COUNT(*) FROM duels d WHERE d.votant = v.id) AS duels,
                           (SELECT COUNT(*) FROM choix c WHERE c.votant = v.id) AS choix,
                           MAX(v.cree, COALESCE((SELECT MAX(cree) FROM duels d WHERE d.votant = v.id), 0),
                                       COALESCE((SELECT MAX(cree) FROM choix c WHERE c.votant = v.id), 0)) AS dernier,
                           (SELECT COUNT(*) FROM votants w WHERE w.ip = v.ip) AS memeAdresse
                    FROM votants v ${cherche ? "WHERE v.pseudo LIKE ? ESCAPE '\\'" : ''}
                    ORDER BY dernier DESC LIMIT 500`).bind(...(cherche ? [cherche] : [])),
  ]);
  // L'empreinte d'adresse ne sort pas d'ici : seulement une lettre commune aux votants qui la partagent.
  const lettres = new Map();
  const lettre = i => (i >= 26 ? lettre(Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + i % 26);
  const rows = liste.results.map(({ ip, ...v }) => {
    if (v.memeAdresse > 1 && !lettres.has(ip)) lettres.set(ip, lettre(lettres.size));
    return { ...v, bloque: !!v.bloque, adresse: v.memeAdresse > 1 ? lettres.get(ip) : null };
  });
  return { resume: resume.results[0], votants: rows, limite: 500 };
}

async function votant(env, id) {
  verifierVotant(id);
  const [v, duels, choix] = await env.DB.batch([
    env.DB.prepare('SELECT id, pseudo, cree, bloque FROM votants WHERE id = ?').bind(id),
    env.DB.prepare(`SELECT d.cree, g.ep AS gauche, r.ep AS droite,
                           CASE d.gagnant WHEN d.gauche THEN 'gauche' WHEN d.droite THEN 'droite' ELSE 'nul' END AS resultat,
                           d.exploit
                    FROM duels d JOIN miniatures g ON g.id = d.gauche JOIN miniatures r ON r.id = d.droite
                    WHERE d.votant = ? ORDER BY d.cree, d.id`).bind(id),
    env.DB.prepare(`SELECT c.prix, m.ep, c.cree FROM choix c JOIN miniatures m ON m.id = c.miniature
                    WHERE c.votant = ? ORDER BY c.prix`).bind(id),
  ]);
  if (!v.results.length) throw new Refus(404, 'votant inconnu');
  return { votant: { ...v.results[0], bloque: !!v.results[0].bloque }, duels: duels.results, choix: choix.results };
}

/* ---------- Supprimer, bloquer ---------- */

// Retire tous les duels et tous les choix des votants donnés, les bloque si demandé, puis recalcule le
// championnat et les Racing Awards — le tout en un seul lot : tout s'applique ou rien.
async function supprimer(env, b) {
  const ids = b.votants;
  if (!Array.isArray(ids) || !ids.length) throw new Refus(400, 'aucun votant');
  if (ids.length > SUPPRESSION_MAX) throw new Refus(400, `pas plus de ${SUPPRESSION_MAX} votants à la fois`);
  ids.forEach(verifierVotant);
  const uniques = [...new Set(ids)], marques = uniques.map(() => '?').join(',');
  const res = await env.DB.batch([
    env.DB.prepare(`DELETE FROM duels WHERE votant IN (${marques})`).bind(...uniques),
    env.DB.prepare(`DELETE FROM choix WHERE votant IN (${marques})`).bind(...uniques),
    ...(b.bloquer === true ? [env.DB.prepare(`UPDATE votants SET bloque = 1 WHERE id IN (${marques})`).bind(...uniques)] : []),
    ...recalculer(env.DB),
  ]);
  return { ok: true, duels: res[0].meta.changes, choix: res[1].meta.changes, bloques: b.bloquer === true ? res[2].meta.changes : 0 };
}

async function debloquer(env, b) {
  verifierVotant(b.votant);
  const r = await env.DB.prepare('UPDATE votants SET bloque = 0 WHERE id = ?').bind(b.votant).run();
  if (!r.meta.changes) throw new Refus(404, 'votant inconnu');
  return { ok: true };
}

/* ---------- Accès réservé ---------- */

// Essai sur l'ordinateur : « npm run admin:dev » passe ADMIN_LOCAL=oui, et l'adresse est alors locale.
// En ligne, l'adresse n'est jamais locale : la porte est fermée même si la variable y était posée.
async function verifierAcces(req, env, url) {
  if (env.ADMIN_LOCAL === 'oui' && ['127.0.0.1', 'localhost'].includes(url.hostname)) return;
  if (!env.ACCESS_EQUIPE || !env.ACCESS_AUD) throw new Refus(503, 'accès réservé pas encore réglé (Cloudflare Access)');
  const jeton = req.headers.get('Cf-Access-Jwt-Assertion');
  if (!jeton) throw new Refus(403, 'accès réservé');
  const ok = await verifierJeton(jeton, {
    iss: `https://${env.ACCESS_EQUIPE}.cloudflareaccess.com`,
    aud: env.ACCESS_AUD,
    cles: await clesAccess(env.ACCESS_EQUIPE),
  });
  if (!ok) throw new Refus(403, 'accès réservé');
}

// Les clés publiques d'Access, gardées une heure par ce programme.
let cache = null;
async function clesAccess(equipe) {
  if (cache && cache.equipe === equipe && cache.jusqua > Date.now()) return cache.cles;
  const r = await fetch(`https://${equipe}.cloudflareaccess.com/cdn-cgi/access/certs`);
  if (!r.ok) throw new Error('clés Access illisibles : ' + r.status);
  const { keys } = await r.json();
  cache = { equipe, cles: keys, jusqua: Date.now() + 3600_000 };
  return keys;
}

/* ---------- Outils ---------- */

function verifierVotant(v) {
  if (typeof v !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(v)) {
    throw new Refus(400, 'identifiant invalide');
  }
  return v;
}

async function lireCorps(req) {
  if (!/^application\/json\b/.test(req.headers.get('Content-Type') || '')) throw new Refus(415, 'JSON attendu');
  const texte = await req.text();
  if (texte.length > 10000) throw new Refus(413, 'demande trop longue');
  try {
    const b = JSON.parse(texte);
    if (b && typeof b === 'object' && !Array.isArray(b)) return b;
  } catch { /* plus bas */ }
  throw new Refus(400, 'demande illisible');
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
