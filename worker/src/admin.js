// Back-office du Racing Club Podcast — Cloudflare Workers + D1 (même base que le programme des votes).
// Lot L-racing-club-podcast, DS-009 : voir qui a voté (pseudo, dates, votes) et supprimer spams et doublons.
//
//   GET  /                 la page du back-office (src/admin.html)
//   GET  /api/votants      résumé et votants (les 500 plus récents ; ?q= cherche un pseudo)
//   GET  /api/votant?id=   les duels et les choix d'un votant (avec l'image de chaque miniature choisie)
//   POST /api/supprimer    { votants: [id, …], bloquer: true|false } : retire leurs votes, recalcule ;
//                          sans bloquer, le votant lui-même est effacé (s'il revient, il repart de zéro) ;
//                          avec bloquer, il reste dans la liste, marqué bloqué, pour refuser ses votes
//   POST /api/debloquer    { votant }
//
// DS-010 : les miniatures du site, leurs images (rangées dans la base, décision du 11/12/2026) et liens.
//   GET  /api/miniatures           toutes, retirées comprises, la plus récente d'abord
//   POST /api/miniature/ajouter    formulaire : ep, titre, lien, image (WebP) — entre dans le site
//   POST /api/miniature/modifier   { id, ep?, titre?, lien?, active? } — active: false = retirée du site
//   POST /api/miniature/image      formulaire : id, image (WebP) — remplace l'image
//   GET  /img/<nom>                une image, pour les vignettes de cette page
// DS-015 : la rétro 2026 (dartois.studio/racing-club/2026/, src/retro.js).
//   GET  /api/retro                l'état du vote et les cœurs de chaque affiche, même avant la révélation
//   POST /api/retro/revelation     { revelation: true | false } — révèle le résultat (vote clos) ou revient au vote
// DS-016 : le site regroupé dartois.studio/racing-club/.
//   POST /api/site/arrivee         { arrivee: 'retro' | 'duels' } — l'onglet qu'ouvre l'adresse nue du site
//   GET  /api/youtube              les dernières vidéos de la chaîne, sans les Shorts (src/youtube.js), pour relier
//                                  une miniature à son épisode sans recopier le lien
//
// Réservé à Guillaume par mot de passe (décision du 12/12/2026, src/connexion.js) :
//   POST /connexion        formulaire : mot_de_passe — pose le cookie de session, renvoie vers /
// Sans session, / montre la page de connexion et tout le reste répond 401. Sans secret MOT_DE_PASSE
// d'au moins 16 caractères, tout est refusé (503). Un programme à part du programme des votes : la page
// publique et /api/etat ne passent jamais par ici.

import PAGE from './admin.html';
import { recalculer } from './compteurs.js';
import { AFFICHES, ARRIVEES, arrivee, estRevelee, lireArrivee, lireRevelation, nomAffiche, recalculerRetro } from './retro.js';
import { servirImage } from './images.js';
import { dernieresVideos } from './youtube.js';
import {
  COOKIE, MOT_DE_PASSE_MIN, SESSION_DUREE,
  creerSession, empreinteAdresse, lireCookie, motDePasseJuste, pageConnexion, sessionValide,
} from './connexion.js';

const SUPPRESSION_MAX = 100;   // votants retirés en une fois (limite des paramètres d'une requête D1)
const IMAGE_MAX = 600 * 1024;  // une miniature WebP pèse 50 à 250 Ko ; la base accepte 2 Mo par ligne
const ACTIVES_MIN = 2;         // en dessous, la page n'a plus de duel à proposer
const ESSAIS_MAX = 10;         // essais de connexion ratés par heure et par adresse

class Refus extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (!env.MOT_DE_PASSE || env.MOT_DE_PASSE.length < MOT_DE_PASSE_MIN) {
        throw new Refus(503, `mot de passe du back-office pas encore réglé (secret MOT_DE_PASSE, ${MOT_DE_PASSE_MIN} caractères au moins)`);
      }
      if (req.method === 'POST' && req.headers.get('Origin') !== url.origin) throw new Refus(403, 'origine refusée');
      if (url.pathname === '/connexion' && req.method === 'POST') return await connexion(req, env);
      if (!await sessionValide(env.MOT_DE_PASSE, lireCookie(req, COOKIE), maintenant())) {
        if (url.pathname === '/' && req.method === 'GET') return page(pageConnexion(), 200);
        throw new Refus(401, 'connexion requise');
      }
      if (url.pathname === '/' && req.method === 'GET') {
        return new Response(PAGE, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
      }
      if (url.pathname === '/api/votants' && req.method === 'GET') return json(await votants(env, url.searchParams.get('q')));
      if (url.pathname === '/api/votant' && req.method === 'GET') return json(await votant(env, url.searchParams.get('id')));
      if (url.pathname === '/api/supprimer' && req.method === 'POST') return json(await supprimer(env, await lireCorps(req)));
      if (url.pathname === '/api/debloquer' && req.method === 'POST') return json(await debloquer(env, await lireCorps(req)));
      if (url.pathname === '/api/miniatures' && req.method === 'GET') return json(await miniatures(env));
      if (url.pathname === '/api/miniature/ajouter' && req.method === 'POST') return json(await ajouter(env, await lireFormulaire(req)));
      if (url.pathname === '/api/miniature/modifier' && req.method === 'POST') return json(await modifier(env, await lireCorps(req)));
      if (url.pathname === '/api/miniature/image' && req.method === 'POST') return json(await remplacerImage(env, await lireFormulaire(req)));
      if (url.pathname === '/api/retro' && req.method === 'GET') return json(await retro(env));
      if (url.pathname === '/api/retro/revelation' && req.method === 'POST') return json(await reveler(env, await lireCorps(req)));
      if (url.pathname === '/api/site/arrivee' && req.method === 'POST') return json(await choisirArrivee(env, await lireCorps(req)));
      if (url.pathname === '/api/youtube' && req.method === 'GET') {
        const videos = await dernieresVideos();
        if (!videos) throw new Refus(502, 'YouTube ne répond pas : coller le lien à la main');
        return json({ videos });
      }
      if (url.pathname.startsWith('/img/') && req.method === 'GET') {
        const r = await servirImage(env, url.pathname);
        if (r) return r;
      }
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
    env.DB.prepare(`SELECT c.prix, m.ep, m.titre, c.cree, CASE WHEN i.nom IS NULL THEN NULL ELSE m.image END AS image
                    FROM choix c JOIN miniatures m ON m.id = c.miniature LEFT JOIN images i ON i.nom = m.image
                    WHERE c.votant = ? ORDER BY c.prix`).bind(id),
  ]);
  if (!v.results.length) throw new Refus(404, 'votant inconnu');
  return { votant: { ...v.results[0], bloque: !!v.results[0].bloque }, duels: duels.results, choix: choix.results };
}

/* ---------- Supprimer, bloquer ---------- */

// Retire tous les duels et tous les choix des votants donnés, puis recalcule le championnat et les Racing
// Awards — le tout en un seul lot : tout s'applique ou rien. Bloquer garde le votant, marqué bloqué (c'est
// sa ligne qui fait refuser ses votes) ; sinon il est effacé, ses envois de prix compris : s'il revient
// voter, il repart de zéro, comme un nouveau votant.
async function supprimer(env, b) {
  const ids = b.votants;
  if (!Array.isArray(ids) || !ids.length) throw new Refus(400, 'aucun votant');
  if (ids.length > SUPPRESSION_MAX) throw new Refus(400, `pas plus de ${SUPPRESSION_MAX} votants à la fois`);
  ids.forEach(verifierVotant);
  const bloquer = b.bloquer === true;
  const uniques = [...new Set(ids)], marques = uniques.map(() => '?').join(',');
  const res = await env.DB.batch([
    env.DB.prepare(`DELETE FROM duels WHERE votant IN (${marques})`).bind(...uniques),
    env.DB.prepare(`DELETE FROM choix WHERE votant IN (${marques})`).bind(...uniques),
    bloquer
      ? env.DB.prepare(`UPDATE votants SET bloque = 1 WHERE id IN (${marques})`).bind(...uniques)
      : env.DB.prepare(`DELETE FROM votants WHERE id IN (${marques})`).bind(...uniques),
    ...(bloquer ? [] : [env.DB.prepare(`DELETE FROM envois_prix WHERE votant IN (${marques})`).bind(...uniques)]),
    ...recalculer(env.DB),
    // La rétro 2026 (DS-015) : leurs cœurs sortent aussi des totaux.
    env.DB.prepare(`DELETE FROM retro_coeurs WHERE votant IN (${marques})`).bind(...uniques),
    ...recalculerRetro(env.DB),
  ]);
  const n = res[2].meta.changes, coeurs = res[res.length - 3].meta.changes;
  return { ok: true, duels: res[0].meta.changes, choix: res[1].meta.changes, coeurs, bloques: bloquer ? n : 0, effaces: bloquer ? 0 : n };
}

/* ---------- La rétro 2026 (DS-015) ---------- */

// Toutes les affiches, même sans cœur, la plus aimée d'abord ; à égalité, l'ordre de la saison.
async function retro(env) {
  const [reg, totaux, resume, arr] = await env.DB.batch([
    lireRevelation(env.DB),
    env.DB.prepare('SELECT affiche, n FROM retro_totaux'),
    env.DB.prepare('SELECT COUNT(*) AS coeurs, COUNT(DISTINCT votant) AS votants FROM retro_coeurs'),
    lireArrivee(env.DB),
  ]);
  const n = Object.fromEntries(totaux.results.map(r => [r.affiche, r.n]));
  const affiches = AFFICHES.map((id, ordre) => ({ id, nom: nomAffiche(id), n: n[id] || 0, ordre }))
    .sort((a, b) => b.n - a.n || a.ordre - b.ordre).map(({ ordre, ...a }) => a);
  return { revelation: estRevelee(reg.results[0]), arrivee: arrivee(arr.results[0]), ...resume.results[0], affiches };
}

// L'écran d'arrivée du site (DS-016) : la rétro ou les duels.
async function choisirArrivee(env, b) {
  if (!ARRIVEES.includes(b.arrivee)) throw new Refus(400, 'arrivee : retro ou duels');
  await env.DB.prepare(`INSERT INTO reglages (cle, valeur) VALUES ('site_arrivee', ?)
                        ON CONFLICT(cle) DO UPDATE SET valeur = excluded.valeur`).bind(b.arrivee).run();
  return { ok: true, arrivee: b.arrivee };
}

async function reveler(env, b) {
  if (typeof b.revelation !== 'boolean') throw new Refus(400, 'revelation : true ou false');
  await env.DB.prepare(`INSERT INTO reglages (cle, valeur) VALUES ('retro_revelation', ?)
                        ON CONFLICT(cle) DO UPDATE SET valeur = excluded.valeur`).bind(b.revelation ? 'oui' : 'non').run();
  return { ok: true, revelation: b.revelation };
}

async function debloquer(env, b) {
  verifierVotant(b.votant);
  const r = await env.DB.prepare('UPDATE votants SET bloque = 0 WHERE id = ?').bind(b.votant).run();
  if (!r.meta.changes) throw new Refus(404, 'votant inconnu');
  return { ok: true };
}

/* ---------- Les miniatures (DS-010) ---------- */

// image = null quand la base n'a pas encore l'image (les 36 de départ, avant l'import groupé).
// nouvelle = la dernière ajoutée parmi celles du site : la page la fait jouer en priorité.
async function miniatures(env) {
  const { results } = await env.DB.prepare(
    `SELECT m.id, m.ep, m.titre, m.lien, m.active, m.ajoutee, CASE WHEN i.nom IS NULL THEN NULL ELSE m.image END AS image,
            COALESCE(s.j, 0) AS matchs
     FROM miniatures m LEFT JOIN images i ON i.nom = m.image LEFT JOIN scores s ON s.miniature = m.id
     ORDER BY m.ep DESC`).all();
  const actives = results.filter(m => m.active);
  const nouvelle = actives.length ? actives.reduce((a, b) => (b.ajoutee > a.ajoutee ? b : a)).id : null;
  return { miniatures: results.map(m => ({ ...m, active: !!m.active })), nouvelle };
}

// La miniature de la semaine : elle entre dans le site tout de suite, et devient la « Nouvelle ».
async function ajouter(env, f) {
  const ep = verifierEp(f.get('ep')), titre = verifierTitre(f.get('titre')), lien = verifierLien(f.get('lien'));
  const donnees = await lireImage(f.get('image'));
  if (await env.DB.prepare('SELECT 1 FROM miniatures WHERE ep = ?').bind(ep).first()) {
    throw new Refus(409, `l'épisode ${ep} est déjà dans la liste`);
  }
  let id = 'ep' + String(ep).padStart(2, '0');
  if (await env.DB.prepare('SELECT 1 FROM miniatures WHERE id = ?').bind(id).first()) id += '-' + hasard(3);
  const nom = `${id}-${hasard(4)}.webp`, maintenant = Math.floor(Date.now() / 1000);
  await sansDoublon(ep, env.DB.batch([
    env.DB.prepare(`INSERT INTO miniatures (id, ep, titre, image, lien, active, ajoutee) VALUES (?, ?, ?, ?, ?, 1, ?)`)
      .bind(id, ep, titre, nom, lien, maintenant),
    env.DB.prepare('INSERT INTO images (nom, miniature, donnees, cree) VALUES (?, ?, ?, ?)').bind(nom, id, donnees, maintenant),
  ]));
  return { ok: true, id, image: nom };
}

// Numéro, titre, lien, et « dans le site / retirée ». Retirer garde ses votes : la remettre les retrouve.
async function modifier(env, b) {
  const id = verifierId(b.id);
  const m = await env.DB.prepare(
    `SELECT m.active, (i.nom IS NOT NULL) AS aImage FROM miniatures m LEFT JOIN images i ON i.nom = m.image WHERE m.id = ?`)
    .bind(id).first();
  if (!m) throw new Refus(404, 'miniature inconnue');
  const champs = {};
  if (b.ep !== undefined) champs.ep = verifierEp(b.ep);
  if (b.titre !== undefined) champs.titre = verifierTitre(b.titre);
  if (b.lien !== undefined) champs.lien = verifierLien(b.lien);
  if (b.active !== undefined) {
    if (typeof b.active !== 'boolean') throw new Refus(400, 'active : oui ou non');
    champs.active = b.active ? 1 : 0;
    if (b.active && !m.aImage) throw new Refus(409, 'pas encore d\'image : en envoyer une avant de la remettre dans le site');
    if (!b.active && m.active) {
      const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM miniatures WHERE active = 1').first();
      if (n - 1 < ACTIVES_MIN) throw new Refus(409, `il faut au moins ${ACTIVES_MIN} miniatures dans le site`);
    }
  }
  const cles = Object.keys(champs);
  if (!cles.length) throw new Refus(400, 'rien à modifier');
  if (champs.ep !== undefined && await env.DB.prepare('SELECT 1 FROM miniatures WHERE ep = ? AND id <> ?').bind(champs.ep, id).first()) {
    throw new Refus(409, `l'épisode ${champs.ep} est déjà dans la liste`);
  }
  await sansDoublon(champs.ep, env.DB.prepare(`UPDATE miniatures SET ${cles.map(k => k + ' = ?').join(', ')} WHERE id = ?`)
    .bind(...cles.map(k => champs[k]), id).run());
  return { ok: true };
}

// Une image neuve sous un nom neuf ; l'ancienne est effacée de la base dans le même lot.
async function remplacerImage(env, f) {
  const id = verifierId(f.get('id'));
  const donnees = await lireImage(f.get('image'));
  const m = await env.DB.prepare('SELECT image FROM miniatures WHERE id = ?').bind(id).first();
  if (!m) throw new Refus(404, 'miniature inconnue');
  const nom = `${id}-${hasard(4)}.webp`;
  await env.DB.batch([
    env.DB.prepare('INSERT INTO images (nom, miniature, donnees, cree) VALUES (?, ?, ?, ?)').bind(nom, id, donnees, Math.floor(Date.now() / 1000)),
    env.DB.prepare('UPDATE miniatures SET image = ? WHERE id = ?').bind(nom, id),
    env.DB.prepare('DELETE FROM images WHERE nom = ?').bind(m.image),
  ]);
  return { ok: true, image: nom };
}

function verifierId(v) {
  if (typeof v !== 'string' || !/^ep[0-9]{1,3}(-[0-9a-f]{6})?$/.test(v)) throw new Refus(400, 'miniature invalide');
  return v;
}
function verifierEp(v) {
  const n = typeof v === 'string' && /^\s*\d+\s*$/.test(v) ? Number(v) : v;
  if (!Number.isInteger(n) || n < 1 || n > 999) throw new Refus(400, 'numéro d\'épisode : un nombre de 1 à 999');
  return n;
}
function verifierTitre(v) {
  const t = typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '';
  if (!t || t.length > 80 || /[\u0000-\u001f\u007f]/.test(t)) throw new Refus(400, 'titre : de 1 à 80 caractères');
  return t;
}
// Vide = pas de lien. Sinon une adresse https:// complète (YouTube, Spotify…).
function verifierLien(v) {
  if (v === null || v === undefined || (typeof v === 'string' && !v.trim())) return null;
  let u;
  try { u = new URL(String(v).trim()); } catch { throw new Refus(400, 'lien : une adresse commençant par https://'); }
  if (u.protocol !== 'https:' || u.href.length > 300) throw new Refus(400, 'lien : une adresse commençant par https://');
  return u.href;
}

// Une image WebP, reconnue à ses premiers octets (RIFF....WEBP), pas au nom de fichier.
async function lireImage(f) {
  if (!f || typeof f === 'string' || typeof f.arrayBuffer !== 'function') throw new Refus(400, 'image manquante');
  if (f.size > IMAGE_MAX) throw new Refus(413, `image trop lourde (${Math.round(IMAGE_MAX / 1024)} Ko au plus)`);
  const o = new Uint8Array(await f.arrayBuffer());
  const txt = (a, b) => String.fromCharCode(...o.subarray(a, b));
  if (o.length < 16 || txt(0, 4) !== 'RIFF' || txt(8, 12) !== 'WEBP') throw new Refus(415, 'image WebP attendue');
  return o;
}

// Deux envois au même moment peuvent passer la vérification du numéro : la base tranche (ep est UNIQUE).
async function sansDoublon(ep, promesse) {
  try { return await promesse; }
  catch (e) {
    if (/UNIQUE/i.test(String(e && e.message))) throw new Refus(409, `l'épisode ${ep} est déjà dans la liste`);
    throw e;
  }
}

function hasard(octets) {
  return [...crypto.getRandomValues(new Uint8Array(octets))].map(b => b.toString(16).padStart(2, '0')).join('');
}

/* ---------- Accès réservé ---------- */

// Au-delà de ESSAIS_MAX essais ratés en une heure depuis une adresse, même le bon mot de passe est refusé :
// deviner un mot de passe de 16 caractères à 10 essais par heure n'aboutit jamais.
async function connexion(req, env) {
  if (!/^application\/x-www-form-urlencoded\b/.test(req.headers.get('Content-Type') || '')) throw new Refus(415, 'formulaire attendu');
  const texte = await req.text();
  if (texte.length > 1000) throw new Refus(413, 'demande trop longue');
  const propose = new URLSearchParams(texte).get('mot_de_passe');
  const t = maintenant(), depuis = t - 3600;
  const ip = await empreinteAdresse(env.MOT_DE_PASSE, req.headers.get('CF-Connecting-IP') || 'inconnue');
  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM essais_connexion WHERE ip = ? AND cree > ?').bind(ip, depuis).first();
  if (n >= ESSAIS_MAX) return page(pageConnexion('Trop d\'essais ratés depuis cette adresse : réessayez dans une heure.'), 429);
  if (!await motDePasseJuste(env.MOT_DE_PASSE, propose)) {
    await env.DB.batch([
      env.DB.prepare('DELETE FROM essais_connexion WHERE cree <= ?').bind(depuis),
      env.DB.prepare('INSERT INTO essais_connexion (ip, cree) VALUES (?, ?)').bind(ip, t),
    ]);
    return page(pageConnexion('Mot de passe incorrect.'), 401);
  }
  const session = await creerSession(env.MOT_DE_PASSE, t);
  return new Response(null, {
    status: 303,
    headers: {
      'Location': '/',
      'Cache-Control': 'no-store',
      'Set-Cookie': `${COOKIE}=${session}; Path=/; Max-Age=${SESSION_DUREE}; HttpOnly; Secure; SameSite=Lax`,
    },
  });
}

const maintenant = () => Math.floor(Date.now() / 1000);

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

async function lireFormulaire(req) {
  if (!/^multipart\/form-data\b/.test(req.headers.get('Content-Type') || '')) throw new Refus(415, 'formulaire attendu');
  if (Number(req.headers.get('Content-Length') || 0) > IMAGE_MAX + 20000) throw new Refus(413, 'demande trop longue');
  try { return await req.formData(); } catch { throw new Refus(400, 'formulaire illisible'); }
}

function page(html, status) {
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
