// Programme des votes de dartois.studio/racing-club-podcast/ — Cloudflare Workers + D1.
// Lot L-racing-club-podcast, DS-005 (décision du 11/12/2026 : Cloudflare, votes sans inscription).
//
//   GET  /api/etat   les miniatures, le championnat et les Racing Awards du public
//   POST /api/duel   { votant, pseudo, gauche, droite, resultat: 'gauche' | 'droite' | 'nul' }
//   POST /api/prix   { votant, pseudo, choix: { or, argent, bronze, image, drole, seum, titre, ref } }
//   GET  /img/<nom>  l'image d'une miniature, rangée dans la base (DS-010, src/images.js)
//   GET  /api/retro  la rétro 2026 (DS-015, src/retro.js) : { revelation } ; une fois révélée, les cœurs par affiche
//   POST /api/coeur  { votant, affiche, coeur: true | false } — pose ou retire un cœur de la rétro 2026
//   GET  /api/videos les deux dernières vidéos de la chaîne, sans les Shorts (src/youtube.js), pour la rétro 2026
//
// Pas d'inscription : le navigateur tire au sort un identifiant (votant) et garde le pseudo.
// Rien ne prouve qui vote ; les limites ci-dessous freinent les abus, le back-office (DS-009) nettoie.
// Les règles de points sont celles de la maquette : victoire 3, nul 1, exploit +1.

import { servirImage } from './images.js';
import { AFFICHES, arrivee, estRevelee, lireArrivee, lireRevelation, recompterAffiche } from './retro.js';
import { dernieresVideos } from './youtube.js';

const NOUVELLE_MIN = 12;       // sous ce nombre de matchs, une miniature n'a pas encore de vrai rang
const ECART_EXPLOIT = 5;        // places d'écart pour qu'une victoire soit un exploit
const MEDAILLES = ['or', 'argent', 'bronze'];
const PRIX = [...MEDAILLES, 'image', 'drole', 'seum', 'titre', 'ref'];

// Limites contre les abus, par heure glissante.
const HEURE = 3600;
const VOTANTS_PAR_ADRESSE = 20;  // nouveaux votants depuis une même adresse
const DUELS_PAR_VOTANT = 100;    // une journée complète = 18 duels
const DUELS_PAR_ADRESSE = 300;   // plusieurs personnes peuvent partager une adresse (box, réseau mobile)
const PRIX_PAR_VOTANT = 60;      // envois du podium et des prix ; un podium complet = 8 envois, un par choix
const PRIX_PAR_ADRESSE = 300;
// Et sur 24 heures glissantes, pour qu'une seule adresse ne mange pas le quota d'écritures gratuit de la
// base (100 000 lignes par jour, environ 5 par duel) : 1 000 duels, c'est 55 journées complètes.
const JOUR = 86400;
const DUELS_PAR_ADRESSE_JOUR = 1000;
// La rétro 2026 : un cœur posé ou retiré compte pour un changement. 47 affiches en tout.
const COEURS_PAR_VOTANT = 150;
const COEURS_PAR_ADRESSE = 300;
const COEURS_PAR_ADRESSE_JOUR = 1000;
const VOTANTS_COEURS_PAR_ADRESSE = 20;   // votants différents qui posent des cœurs depuis une même adresse, par heure
const CORPS_MAX = 2000;         // taille maximale d'une demande, en caractères

class Refus extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const cors = enTetesCors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    try {
      if (req.method === 'POST' && !cors['Access-Control-Allow-Origin']) throw new Refus(403, 'origine refusée');
      if (url.pathname === '/api/etat' && req.method === 'GET') return json(await etat(env), 200, cors);
      if (url.pathname === '/api/duel' && req.method === 'POST') return json(await duel(req, env), 200, cors);
      if (url.pathname === '/api/prix' && req.method === 'POST') return json(await prix(req, env), 200, cors);
      if (url.pathname === '/api/retro' && req.method === 'GET') return json(await retro(env), 200, cors);
      if (url.pathname === '/api/coeur' && req.method === 'POST') return json(await coeur(req, env), 200, cors);
      // Le flux de YouTube est gardé 10 minutes par Cloudflare (src/youtube.js) ; s'il ne répond pas, la page
      // garde les vidéos écrites en dur.
      if (url.pathname === '/api/videos' && req.method === 'GET') return json({ videos: ((await dernieresVideos()) || []).slice(0, 2) }, 200, cors);
      if (url.pathname.startsWith('/img/') && req.method === 'GET') {
        const r = await servirImage(env, url.pathname);
        if (r) return r;
      }
      throw new Refus(404, 'introuvable');
    } catch (e) {
      if (e instanceof Refus) return json({ erreur: e.message }, e.status, cors);
      console.error(e);
      return json({ erreur: 'erreur interne' }, 500, cors);
    }
  },
};

/* ---------- GET /api/etat ---------- */

async function etat(env) {
  const [mins, palm] = await env.DB.batch([
    env.DB.prepare(`SELECT m.id, m.ep, m.titre, m.image, m.lien, m.ajoutee,
                           COALESCE(s.j,0) AS J, COALESCE(s.v,0) AS V, COALESCE(s.n,0) AS N,
                           COALESCE(s.d,0) AS D, COALESCE(s.x,0) AS X
                    FROM miniatures m LEFT JOIN scores s ON s.miniature = m.id
                    WHERE m.active = 1 ORDER BY m.ep`),
    env.DB.prepare(`SELECT p.prix, p.miniature, p.voix FROM palmares p
                    JOIN miniatures m ON m.id = p.miniature AND m.active = 1
                    WHERE p.voix > 0 ORDER BY p.prix, p.voix DESC, m.ep`),
  ]);
  const awards = {};
  for (const r of palm.results) (awards[r.prix] ||= []).push({ id: r.miniature, voix: r.voix });
  return { miniatures: mins.results, awards };
}

/* ---------- POST /api/duel ---------- */

async function duel(req, env) {
  const b = await lireCorps(req);
  const votant = verifierVotant(b.votant), pseudo = verifierPseudo(b.pseudo);
  const { gauche, droite, resultat } = b;
  if (typeof gauche !== 'string' || typeof droite !== 'string' || gauche === droite) throw new Refus(400, 'duel invalide');
  if (!['gauche', 'droite', 'nul'].includes(resultat)) throw new Refus(400, 'résultat invalide');

  // Le classement d'avant le vote : il dit s'il y a exploit. Lu avant d'enregistrer le votant,
  // pour qu'un duel refusé (miniature inconnue) ne laisse aucune trace.
  const { results: tableau } = await env.DB.prepare(
    `SELECT m.id, m.ep, COALESCE(s.j,0) AS J, COALESCE(s.v,0) AS V, COALESCE(s.n,0) AS N, COALESCE(s.x,0) AS X
     FROM miniatures m LEFT JOIN scores s ON s.miniature = m.id WHERE m.active = 1`).all();
  const G = tableau.find(m => m.id === gauche), D = tableau.find(m => m.id === droite);
  if (!G || !D) throw new Refus(400, 'miniature inconnue');

  const ip = await empreinteAdresse(req, env);
  const t = maintenant();
  await assurerVotant(env, votant, pseudo, ip, t);

  const [parVotant, parAdresse, parAdresseJour] = await env.DB.batch([
    env.DB.prepare('SELECT COUNT(*) AS c FROM duels WHERE votant = ? AND cree > ?').bind(votant, t - HEURE),
    env.DB.prepare('SELECT COUNT(*) AS c FROM duels WHERE ip = ? AND cree > ?').bind(ip, t - HEURE),
    env.DB.prepare('SELECT COUNT(*) AS c FROM duels WHERE ip = ? AND cree > ?').bind(ip, t - JOUR),
  ]);
  if (parVotant.results[0].c >= DUELS_PAR_VOTANT) throw new Refus(429, 'trop de duels, reviens dans un moment');
  if (parAdresse.results[0].c >= DUELS_PAR_ADRESSE) throw new Refus(429, 'trop de duels depuis cette adresse, reviens dans un moment');
  if (parAdresseJour.results[0].c >= DUELS_PAR_ADRESSE_JOUR) throw new Refus(429, 'trop de duels depuis cette adresse aujourd\'hui, reviens demain');

  let gagnant = null, perdant = null, exploit = 0;
  if (resultat !== 'nul') {
    [gagnant, perdant] = resultat === 'gauche' ? [G, D] : [D, G];
    const rang = rangs(tableau);
    if (gagnant.J >= NOUVELLE_MIN && perdant.J >= NOUVELLE_MIN
        && rang.get(gagnant.id) - rang.get(perdant.id) >= ECART_EXPLOIT) exploit = 1;
  }

  const ajout = (id, v, n, d, x) => env.DB.prepare(
    `INSERT INTO scores (miniature, j, v, n, d, x) VALUES (?, 1, ?, ?, ?, ?)
     ON CONFLICT(miniature) DO UPDATE SET j = j + 1, v = v + excluded.v, n = n + excluded.n,
                                          d = d + excluded.d, x = x + excluded.x`).bind(id, v, n, d, x);
  const paire = [gauche, droite].sort().join('|');
  try {
    // Un seul lot : le duel et les deux scores s'écrivent ensemble ou pas du tout.
    await env.DB.batch([
      env.DB.prepare(`INSERT INTO duels (votant, gauche, droite, gagnant, exploit, paire, ip, cree)
                      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
        .bind(votant, gauche, droite, gagnant ? gagnant.id : null, exploit, paire, ip, t),
      ...(gagnant
        ? [ajout(gagnant.id, 1, 0, 0, exploit), ajout(perdant.id, 0, 0, 1, 0)]
        : [ajout(gauche, 0, 1, 0, 0), ajout(droite, 0, 1, 0, 0)]),
    ]);
  } catch (e) {
    if (/UNIQUE/.test(String(e && e.message))) throw new Refus(409, 'duel déjà joué');
    throw e;
  }
  return { ok: true, exploit: !!exploit };
}

// Rang de chaque miniature (DS-008), même règle que la page (racing-club/index.html depuis DS-016, devant et
// rankMap) : celles qui ont joué d'abord, puis les points, le % de victoires, le moins de matchs joués.
// À égalité parfaite, même rang : un rang = 1 + le nombre de miniatures devant. Le numéro d'épisode ne
// départage plus : deux miniatures à égalité ne sont jamais à 5 places l'une de l'autre, donc pas d'exploit.
const pts = m => 3 * m.V + m.N + m.X;
const pct = m => m.J ? Math.round(100 * m.V / m.J) : 0;
const joue = m => m.J > 0;
const devant = (a, b) => (joue(b) - joue(a)) || pts(b) - pts(a) || pct(b) - pct(a) || a.J - b.J;   // < 0 : a devant b
function rangs(tableau) {
  return new Map(tableau.map(m => [m.id, 1 + tableau.filter(o => devant(o, m) < 0).length]));
}

/* ---------- POST /api/prix ---------- */

// La demande porte TOUS les choix du votant : un prix absent est un prix retiré.
async function prix(req, env) {
  const b = await lireCorps(req);
  const votant = verifierVotant(b.votant), pseudo = verifierPseudo(b.pseudo);
  const choix = b.choix;
  if (!choix || typeof choix !== 'object' || Array.isArray(choix)) throw new Refus(400, 'choix invalides');
  for (const [k, v] of Object.entries(choix)) {
    if (!PRIX.includes(k)) throw new Refus(400, 'prix inconnu');
    if (v !== null && typeof v !== 'string') throw new Refus(400, 'choix invalides');
  }
  const podium = MEDAILLES.map(k => choix[k]).filter(Boolean);
  if (new Set(podium).size !== podium.length) throw new Refus(400, 'une seule médaille par miniature');

  const { results: actives } = await env.DB.prepare('SELECT id FROM miniatures WHERE active = 1').all();
  const connues = new Set(actives.map(m => m.id));
  for (const v of Object.values(choix)) if (v && !connues.has(v)) throw new Refus(400, 'miniature inconnue');

  const ip = await empreinteAdresse(req, env);
  const t = maintenant();
  await assurerVotant(env, votant, pseudo, ip, t);

  const { results: avant } = await env.DB.prepare('SELECT prix, miniature FROM choix WHERE votant = ?').bind(votant).all();
  const ancien = Object.fromEntries(avant.map(r => [r.prix, r.miniature]));
  const ops = [];
  for (const k of PRIX) {
    const a = ancien[k] || null, n = choix[k] || null;
    if (a === n) continue;
    if (a) ops.push(env.DB.prepare('UPDATE palmares SET voix = voix - 1 WHERE prix = ? AND miniature = ?').bind(k, a));
    if (n) {
      ops.push(env.DB.prepare(`INSERT INTO palmares (prix, miniature, voix) VALUES (?, ?, 1)
                               ON CONFLICT(prix, miniature) DO UPDATE SET voix = voix + 1`).bind(k, n));
      ops.push(env.DB.prepare(`INSERT INTO choix (votant, prix, miniature, cree) VALUES (?, ?, ?, ?)
                               ON CONFLICT(votant, prix) DO UPDATE SET miniature = excluded.miniature, cree = excluded.cree`)
        .bind(votant, k, n, t));
    } else {
      ops.push(env.DB.prepare('DELETE FROM choix WHERE votant = ? AND prix = ?').bind(votant, k));
    }
  }
  // Un envoi qui ne change rien n'écrit rien : il n'est ni compté ni limité.
  if (!ops.length) return { ok: true };
  const [parVotant, parAdresse] = await env.DB.batch([
    env.DB.prepare('SELECT COUNT(*) AS c FROM envois_prix WHERE votant = ? AND cree > ?').bind(votant, t - HEURE),
    env.DB.prepare('SELECT COUNT(*) AS c FROM envois_prix WHERE ip = ? AND cree > ?').bind(ip, t - HEURE),
  ]);
  if (parVotant.results[0].c >= PRIX_PAR_VOTANT) throw new Refus(429, 'trop de changements de prix, reviens dans un moment');
  if (parAdresse.results[0].c >= PRIX_PAR_ADRESSE) throw new Refus(429, 'trop de changements de prix depuis cette adresse, reviens dans un moment');
  ops.push(
    env.DB.prepare('DELETE FROM envois_prix WHERE votant = ? AND cree <= ?').bind(votant, t - HEURE),
    env.DB.prepare('INSERT INTO envois_prix (votant, ip, cree) VALUES (?, ?, ?)').bind(votant, ip, t));
  await env.DB.batch(ops);
  return { ok: true };
}

/* ---------- La rétro 2026 (DS-015) ---------- */

// Pendant le vote, rien que l'état : les totaux restent cachés jusqu'à la révélation. Et l'écran d'arrivée du site
// (DS-016), que la page lit avant de s'afficher.
async function retro(env) {
  const [reg, arr] = await env.DB.batch([lireRevelation(env.DB), lireArrivee(env.DB)]);
  const site = arrivee(arr.results[0]);
  if (!estRevelee(reg.results[0])) return { revelation: false, arrivee: site };
  const { results } = await env.DB.prepare('SELECT affiche, n FROM retro_totaux WHERE n > 0').all();
  return { revelation: true, arrivee: site, coeurs: Object.fromEntries(results.map(r => [r.affiche, r.n])) };
}

// Pose (coeur: true) ou retire (coeur: false) un cœur. La demande dit l'état voulu, pas un basculement :
// renvoyer la même ne change rien. Pas de pseudo : le votant des duels est repris s'il existe (il peut être
// bloqué au back-office), sinon la page en tire un au sort.
async function coeur(req, env) {
  const b = await lireCorps(req);
  const votant = verifierVotant(b.votant);
  if (!AFFICHES.includes(b.affiche)) throw new Refus(400, 'affiche inconnue');
  if (typeof b.coeur !== 'boolean') throw new Refus(400, 'cœur invalide');
  const [reg, v, deja] = await env.DB.batch([
    lireRevelation(env.DB),
    env.DB.prepare('SELECT bloque FROM votants WHERE id = ?').bind(votant),
    env.DB.prepare('SELECT 1 AS x FROM retro_coeurs WHERE votant = ? AND affiche = ?').bind(votant, b.affiche),
  ]);
  if (estRevelee(reg.results[0])) throw new Refus(409, 'le vote est clos');
  if (v.results[0] && v.results[0].bloque) throw new Refus(403, 'vote refusé');
  // Déjà dans l'état voulu : rien à écrire, ni compté ni limité.
  if ((deja.results.length > 0) === b.coeur) return { ok: true };

  const ip = await empreinteAdresse(req, env);
  const t = maintenant();
  const [parVotant, parAdresse, parAdresseJour, votantsAdresse] = await env.DB.batch([
    env.DB.prepare('SELECT COUNT(*) AS c FROM retro_envois WHERE votant = ? AND cree > ?').bind(votant, t - HEURE),
    env.DB.prepare('SELECT COUNT(*) AS c FROM retro_envois WHERE ip = ? AND cree > ?').bind(ip, t - HEURE),
    env.DB.prepare('SELECT COUNT(*) AS c FROM retro_envois WHERE ip = ? AND cree > ?').bind(ip, t - JOUR),
    env.DB.prepare('SELECT COUNT(DISTINCT votant) AS c, SUM(votant = ?) AS moi FROM retro_envois WHERE ip = ? AND cree > ?')
      .bind(votant, ip, t - HEURE),
  ]);
  if (parVotant.results[0].c >= COEURS_PAR_VOTANT) throw new Refus(429, 'trop de cœurs, reviens dans un moment');
  if (parAdresse.results[0].c >= COEURS_PAR_ADRESSE) throw new Refus(429, 'trop de cœurs depuis cette adresse, reviens dans un moment');
  if (parAdresseJour.results[0].c >= COEURS_PAR_ADRESSE_JOUR) throw new Refus(429, 'trop de cœurs depuis cette adresse aujourd\'hui, reviens demain');
  const va = votantsAdresse.results[0];
  if (!va.moi && va.c >= VOTANTS_COEURS_PAR_ADRESSE) throw new Refus(429, 'trop de nouveaux votants depuis cette adresse, reviens dans un moment');

  // Un seul lot : le cœur, le total de l'affiche et le relevé s'écrivent ensemble ou pas du tout.
  await env.DB.batch([
    b.coeur
      ? env.DB.prepare('INSERT INTO retro_coeurs (votant, affiche, ip, cree) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING')
          .bind(votant, b.affiche, ip, t)
      : env.DB.prepare('DELETE FROM retro_coeurs WHERE votant = ? AND affiche = ?').bind(votant, b.affiche),
    recompterAffiche(env.DB, b.affiche),
    env.DB.prepare('DELETE FROM retro_envois WHERE ip = ? AND cree <= ?').bind(ip, t - JOUR),
    env.DB.prepare('INSERT INTO retro_envois (votant, ip, cree) VALUES (?, ?, ?)').bind(votant, ip, t),
  ]);
  return { ok: true };
}

/* ---------- Votants ---------- */

async function assurerVotant(env, votant, pseudo, ip, t) {
  const v = await env.DB.prepare('SELECT pseudo, bloque FROM votants WHERE id = ?').bind(votant).first();
  if (v) {
    if (v.bloque) throw new Refus(403, 'vote refusé');
    if (v.pseudo !== pseudo) await env.DB.prepare('UPDATE votants SET pseudo = ? WHERE id = ?').bind(pseudo, votant).run();
    return;
  }
  const n = await env.DB.prepare('SELECT COUNT(*) AS c FROM votants WHERE ip = ? AND cree > ?').bind(ip, t - HEURE).first();
  if (n.c >= VOTANTS_PAR_ADRESSE) throw new Refus(429, 'trop de nouveaux votants depuis cette adresse, reviens dans un moment');
  await env.DB.prepare('INSERT INTO votants (id, pseudo, ip, cree) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING')
    .bind(votant, pseudo, ip, t).run();
}

function verifierVotant(v) {
  if (typeof v !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(v)) {
    throw new Refus(400, 'identifiant invalide');
  }
  return v;
}

// Un pseudo : 2 à 24 caractères visibles, espaces resserrés, sans caractères de contrôle.
function verifierPseudo(p) {
  if (typeof p !== 'string') throw new Refus(400, 'pseudo manquant');
  const s = p.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, '')
             .replace(/\s+/g, ' ').trim();
  const n = [...s].length;
  if (n < 2 || n > 24) throw new Refus(400, 'pseudo : entre 2 et 24 caractères');
  return s;
}

/* ---------- Outils ---------- */

async function lireCorps(req) {
  const texte = await req.text();
  if (texte.length > CORPS_MAX) throw new Refus(413, 'demande trop longue');
  try {
    const b = JSON.parse(texte);
    if (b && typeof b === 'object' && !Array.isArray(b)) return b;
  } catch { /* plus bas */ }
  throw new Refus(400, 'demande illisible');
}

// L'adresse du visiteur n'est jamais gardée telle quelle : seulement une empreinte, calculée avec un
// secret (SEL) que seul le programme connaît, et qui sert à compter les votes venus d'une même adresse.
async function empreinteAdresse(req, env) {
  if (!env.SEL) throw new Error('secret SEL absent');
  const ip = req.headers.get('CF-Connecting-IP') || 'inconnue';
  const cle = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.SEL),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', cle, new TextEncoder().encode(ip));
  return [...new Uint8Array(sig).slice(0, 12)].map(x => x.toString(16).padStart(2, '0')).join('');
}

function enTetesCors(req, env) {
  const origine = req.headers.get('Origin');
  const permises = String(env.ORIGINES || '').split(',').map(s => s.trim()).filter(Boolean);
  const h = { 'Vary': 'Origin' };
  if (origine && permises.includes(origine)) {
    h['Access-Control-Allow-Origin'] = origine;
    h['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    h['Access-Control-Allow-Headers'] = 'Content-Type';
    h['Access-Control-Max-Age'] = '86400';
  }
  return h;
}

function json(data, status, extra) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });
}

const maintenant = () => Math.floor(Date.now() / 1000);
