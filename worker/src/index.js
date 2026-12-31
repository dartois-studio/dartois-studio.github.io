// Programme des votes de dartois.studio/racing-club/ — Cloudflare Workers + D1.
// Lot L-racing-club-podcast, DS-005 (décision du 11/12/2026 : Cloudflare, votes sans inscription).
// Depuis DS-019 (lot L-racing-club-vote-coeurs, 14/12/2026), les ♥ de la rétro sont le seul vote : les duels, le podium
// et les Racing Awards sont fermés (/api/etat, /api/duel, /api/prix, /img/ répondent 404). Leurs votes restent en
// base, jamais affichés.
//
//   GET  /api/retro  la rétro 2026 (DS-015, src/retro.js) : { revelation, clos } ; une fois révélée, les cœurs par affiche
//   POST /api/coeur  { votant, affiche, coeur: true | false } — pose ou retire un cœur de la rétro 2026
//   POST /api/profil { votant, prenom, email?, instagram?, x? } — qui vote, pour le back-office seulement ; jamais relu
//                    par la page. { votant, effacer: true } efface tout
//   POST /api/moi    { votant } — ce que la base garde de ce votant : { coeurs: [affiche, …], profil: true | false } ;
//                    la page s'y aligne, si bien qu'un votant retiré au back-office repart de zéro
//   GET  /api/videos les deux dernières vidéos de la chaîne, sans les Shorts (src/youtube.js), pour la rétro 2026
//
// Pas d'inscription : le navigateur tire au sort un identifiant (votant). Rien ne prouve qui vote ; les limites
// ci-dessous freinent les abus, le back-office (DS-009, DS-019) voit, supprime et bloque les votants des ♥.

import { AFFICHES, SI_OUVERT, estBloque, etatDe, lireEtat, recompterAffiche } from './retro.js';
import { dernieresVideos } from './youtube.js';

// Limites contre les abus. Un cœur posé ou retiré compte pour un changement ; 50 affiches en tout.
const HEURE = 3600;
const JOUR = 86400;
const COEURS_PAR_VOTANT = 150;
const COEURS_PAR_ADRESSE = 300;
// Sur 24 heures glissantes, pour qu'une seule adresse ne mange pas le quota d'écritures gratuit de la base
// (100 000 lignes par jour).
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
      if (url.pathname === '/api/retro' && req.method === 'GET') return json(await retro(env), 200, cors);
      if (url.pathname === '/api/coeur' && req.method === 'POST') return json(await coeur(req, env), 200, cors);
      if (url.pathname === '/api/profil' && req.method === 'POST') return json(await profil(req, env), 200, cors);
      if (url.pathname === '/api/moi' && req.method === 'POST') return json(await moi(req, env), 200, cors);
      // Le flux de YouTube est gardé 10 minutes par Cloudflare (src/youtube.js) ; s'il ne répond pas, la page
      // garde les vidéos écrites en dur.
      if (url.pathname === '/api/videos' && req.method === 'GET') return json({ videos: ((await dernieresVideos()) || []).slice(0, 2) }, 200, cors);
      throw new Refus(404, 'introuvable');
    } catch (e) {
      if (e instanceof Refus) return json({ erreur: e.message }, e.status, cors);
      console.error(e);
      return json({ erreur: 'erreur interne' }, 500, cors);
    }
  },
};

/* ---------- La rétro 2026 (DS-015) ---------- */

// Rien que l'état, vote ouvert ou clos : les totaux restent cachés jusqu'à la révélation.
async function retro(env) {
  const etat = etatDe(await lireEtat(env.DB).first());
  if (etat !== 'revele') return { revelation: false, clos: etat === 'clos' };
  const { results } = await env.DB.prepare('SELECT affiche, n FROM retro_totaux WHERE n > 0').all();
  return { revelation: true, clos: true, coeurs: Object.fromEntries(results.map(r => [r.affiche, r.n])) };
}

// Pose (coeur: true) ou retire (coeur: false) un cœur. La demande dit l'état voulu, pas un basculement :
// renvoyer la même ne change rien. Un votant bloqué au back-office (table retro_bloques, DS-019) est refusé.
async function coeur(req, env) {
  const b = await lireCorps(req);
  const votant = verifierVotant(b.votant);
  if (!AFFICHES.includes(b.affiche)) throw new Refus(400, 'affiche inconnue');
  if (typeof b.coeur !== 'boolean') throw new Refus(400, 'cœur invalide');
  const [reg, bloque, deja] = await env.DB.batch([
    lireEtat(env.DB),
    estBloque(env.DB, votant),
    env.DB.prepare('SELECT 1 AS x FROM retro_coeurs WHERE votant = ? AND affiche = ?').bind(votant, b.affiche),
  ]);
  // La clôture : plus aucun cœur posé ni retiré.
  if (etatDe(reg.results[0]) !== 'ouvert') throw new Refus(409, 'le vote est clos');
  if (bloque.results.length) throw new Refus(403, 'vote refusé');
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

  // Un seul lot : le cœur, le total de l'affiche et le relevé s'écrivent ensemble ou pas du tout. Le vote a pu être clos
  // depuis la lecture plus haut : le lot relit l'état, et n'écrit le cœur que s'il est encore ouvert.
  const [encore] = await env.DB.batch([
    lireEtat(env.DB),
    b.coeur
      ? env.DB.prepare(`INSERT INTO retro_coeurs (votant, affiche, ip, cree) SELECT ?, ?, ?, ? WHERE ${SI_OUVERT} ON CONFLICT DO NOTHING`)
          .bind(votant, b.affiche, ip, t)
      : env.DB.prepare(`DELETE FROM retro_coeurs WHERE votant = ? AND affiche = ? AND ${SI_OUVERT}`).bind(votant, b.affiche),
    recompterAffiche(env.DB, b.affiche),
    env.DB.prepare('DELETE FROM retro_envois WHERE ip = ? AND cree <= ?').bind(ip, t - JOUR),
    env.DB.prepare('INSERT INTO retro_envois (votant, ip, cree) VALUES (?, ?, ?)').bind(votant, ip, t),
  ]);
  if (etatDe(encore.results[0]) !== 'ouvert') throw new Refus(409, 'le vote est clos');
  return { ok: true };
}

// Lecture seule. Le prénom et le contact ne sortent pas d'ici : seulement s'il y en a. En POST, pour que l'identifiant du
// votant, qui vaut mot de passe, ne traîne pas dans une adresse.
async function moi(req, env) {
  const votant = verifierVotant((await lireCorps(req)).votant);
  const [coeurs, profil] = await env.DB.batch([
    env.DB.prepare('SELECT affiche FROM retro_coeurs WHERE votant = ?').bind(votant),
    env.DB.prepare('SELECT 1 AS x FROM retro_profils WHERE votant = ?').bind(votant),
  ]);
  return { coeurs: coeurs.results.map(c => c.affiche), profil: profil.results.length > 0 };
}

// Le prénom du votant, et s'il le veut un e-mail et ses pseudos Instagram et X. Il faut avoir déjà posé un cœur : sans
// cette règle, n'importe qui remplirait la base de noms. Chaque envoi remplace le précédent en entier et compte dans
// les mêmes limites que les cœurs.
async function profil(req, env) {
  const b = await lireCorps(req);
  const votant = verifierVotant(b.votant);
  // Effacer ses informations reste possible à tout moment, même bloqué ou une fois le vote clos.
  if (b.effacer === true) {
    await env.DB.prepare('DELETE FROM retro_profils WHERE votant = ?').bind(votant).run();
    return { ok: true };
  }
  const p = lireProfil(b);
  const ip = await empreinteAdresse(req, env);
  const t = maintenant();
  const [reg, bloque, vote, parVotant, parAdresse, parAdresseJour] = await env.DB.batch([
    lireEtat(env.DB),
    estBloque(env.DB, votant),
    env.DB.prepare('SELECT 1 AS x FROM retro_coeurs WHERE votant = ? LIMIT 1').bind(votant),
    env.DB.prepare('SELECT COUNT(*) AS c FROM retro_envois WHERE votant = ? AND cree > ?').bind(votant, t - HEURE),
    env.DB.prepare('SELECT COUNT(*) AS c FROM retro_envois WHERE ip = ? AND cree > ?').bind(ip, t - HEURE),
    env.DB.prepare('SELECT COUNT(*) AS c FROM retro_envois WHERE ip = ? AND cree > ?').bind(ip, t - JOUR),
  ]);
  if (etatDe(reg.results[0]) !== 'ouvert') throw new Refus(409, 'le vote est clos');
  if (bloque.results.length) throw new Refus(403, 'vote refusé');
  if (!vote.results.length) throw new Refus(403, 'mets d\'abord un cœur');
  if (parVotant.results[0].c >= COEURS_PAR_VOTANT || parAdresse.results[0].c >= COEURS_PAR_ADRESSE
    || parAdresseJour.results[0].c >= COEURS_PAR_ADRESSE_JOUR) throw new Refus(429, 'trop d\'envois, reviens dans un moment');
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO retro_profils (votant, prenom, email, instagram, x, cree, modifie) VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(votant) DO UPDATE SET prenom = excluded.prenom, email = excluded.email, instagram = excluded.instagram,
        x = excluded.x, reseau = NULL, pseudo = NULL, modifie = excluded.modifie`).bind(votant, p.prenom, p.email, p.instagram, p.x, t, t),
    env.DB.prepare('INSERT INTO retro_envois (votant, ip, cree) VALUES (?, ?, ?)').bind(votant, ip, t),
  ]);
  return { ok: true };
}

// Mêmes règles que la fenêtre de la page (racing-club/index.html).
function lireProfil(b) {
  const texte = (v, max, nom) => {
    if (v === undefined || v === null) return '';
    if (typeof v !== 'string') throw new Refus(400, `${nom} invalide`);
    const s = v.replace(/[\p{C}\s]+/gu, ' ').trim();
    if (s.length > max) throw new Refus(400, `${nom} trop long`);
    return s;
  };
  const prenom = texte(b.prenom, 30, 'prénom');
  if (!/\p{L}/u.test(prenom)) throw new Refus(400, 'prénom manquant');
  const email = texte(b.email, 120, 'e-mail');
  if (email && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>".]{2,}$/.test(email)) throw new Refus(400, 'e-mail invalide');
  const lirePseudo = (v, nom) => {
    const s = texte(v, 31, nom).replace(/^@/, '');
    if (s && !/^[A-Za-z0-9._]{1,30}$/.test(s)) throw new Refus(400, `${nom} invalide`);
    return s || null;
  };
  // Une page ouverte avant DS-045 envoie encore un seul pseudo, avec son réseau.
  if (b.pseudo && !['instagram', 'x'].includes(b.reseau)) throw new Refus(400, 'réseau inconnu');
  const ancien = b.pseudo ? { [b.reseau]: b.pseudo } : {};
  return { prenom, email: email || null, instagram: lirePseudo(b.instagram ?? ancien.instagram, 'pseudo Instagram'), x: lirePseudo(b.x ?? ancien.x, 'pseudo X') };
}

/* ---------- Outils ---------- */

function verifierVotant(v) {
  if (typeof v !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(v)) {
    throw new Refus(400, 'identifiant invalide');
  }
  return v;
}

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
