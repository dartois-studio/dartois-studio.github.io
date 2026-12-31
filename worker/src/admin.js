// Back-office du Racing Club Podcast — Cloudflare Workers + D1 (même base que le programme des votes).
// Lot L-racing-club-podcast, DS-009 ; refait pour les ♥ par DS-019 (lot L-racing-club-vote-coeurs, 14/12/2026) :
// les ♥ de la rétro sont le seul vote. Les duels, le podium, les Racing Awards et les miniatures sont fermés ;
// leurs données restent en base, jamais affichées.
//
//   GET  /                 la page du back-office (src/admin.html)
//   GET  /api/votants      les votants des ♥ (prénom et contact s'ils les ont donnés, cœurs, dates, adresse partagée, bloqué) et les nouveaux votants par jour
//   GET  /api/votant?id=   les cœurs d'un votant
//   POST /api/supprimer    { votants: [id, …], bloquer: true|false } : retire leurs cœurs et leur prénom, recalcule les totaux ;
//                          avec bloquer, leurs cœurs suivants sont refusés (table retro_bloques)
//   POST /api/debloquer    { votant }
//   GET  /api/retro                l'état du vote et le classement des affiches, même avant la révélation : titre, match, date,
//                                  cœurs, cœurs par jour, adresses différentes (DS-041)
//   POST /api/retro/etat           { etat: 'ouvert' | 'clos' | 'revele' } — rouvre le vote, le clôt sans rien montrer au
//                                  public, ou révèle le résultat (DS-044)
//
// Réservé à Guillaume par mot de passe (décision du 12/12/2026, src/connexion.js) :
//   POST /connexion        formulaire : mot_de_passe — pose le cookie de session, renvoie vers /
// Sans session, / montre la page de connexion et tout le reste répond 401. Sans secret MOT_DE_PASSE
// d'au moins 16 caractères, tout est refusé (503). Un programme à part du programme des votes : la page
// publique ne passe jamais par ici.

import PAGE from './admin.html';
import { EMISSIONS } from './emissions.js';
import { AFFICHES, VALEURS, etatDe, lireEtat, nomAffiche, recalculerRetro } from './retro.js';
import {
  COOKIE, MOT_DE_PASSE_MIN, SESSION_DUREE,
  creerSession, empreinteAdresse, lireCookie, motDePasseJuste, pageConnexion, sessionValide,
} from './connexion.js';

const SUPPRESSION_MAX = 100;   // votants retirés en une fois (limite des paramètres d'une requête D1)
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
      if (url.pathname === '/' && req.method === 'GET') return page(PAGE, 200);
      if (url.pathname === '/api/votants' && req.method === 'GET') return json(await votants(env));
      if (url.pathname === '/api/votant' && req.method === 'GET') return json(await votant(env, url.searchParams.get('id')));
      if (url.pathname === '/api/supprimer' && req.method === 'POST') return json(await supprimer(env, await lireCorps(req)));
      if (url.pathname === '/api/debloquer' && req.method === 'POST') return json(await debloquer(env, await lireCorps(req)));
      if (url.pathname === '/api/retro' && req.method === 'GET') return json(await retro(env));
      if (url.pathname === '/api/retro/etat' && req.method === 'POST') return json(await changerEtat(env, await lireCorps(req)));
      throw new Refus(404, 'introuvable');
    } catch (e) {
      if (e instanceof Refus) return json({ erreur: e.message }, e.status);
      console.error(e);
      return json({ erreur: 'erreur interne' }, 500);
    }
  },
};

/* ---------- Les votants des ♥ (DS-019) ---------- */

// Le jour d'une date, à l'heure de Paris : « 2026-12-14 ».
const JOUR = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' });
const jour = t => JOUR.format(new Date(t * 1000));

// Tout se calcule ici, à partir des cœurs gardés : quelques milliers de lignes, lues seulement quand Guillaume
// ouvre le back-office. Un votant bloqué sans cœur (ses cœurs ont été retirés en le bloquant) reste dans la liste.
async function votants(env) {
  const [coeurs, bloques, profils] = await env.DB.batch([
    env.DB.prepare('SELECT votant, ip, cree FROM retro_coeurs'),
    env.DB.prepare('SELECT votant, cree FROM retro_bloques'),
    env.DB.prepare('SELECT votant, prenom, email, reseau, pseudo, modifie FROM retro_profils'),
  ]);
  const parVotant = new Map(), parAdresse = new Map();
  for (const c of coeurs.results) {
    let v = parVotant.get(c.votant);
    if (!v) parVotant.set(c.votant, v = { id: c.votant, coeurs: 0, premier: c.cree, dernier: c.cree, ips: new Set() });
    v.coeurs++;
    v.premier = Math.min(v.premier, c.cree); v.dernier = Math.max(v.dernier, c.cree);
    v.ips.add(c.ip);
    if (!parAdresse.has(c.ip)) parAdresse.set(c.ip, new Set());
    parAdresse.get(c.ip).add(c.votant);
  }
  const bloque = new Set(bloques.results.map(b => b.votant));
  for (const b of bloques.results) {
    if (!parVotant.has(b.votant)) parVotant.set(b.votant, { id: b.votant, coeurs: 0, premier: null, dernier: b.cree, ips: new Set() });
  }
  // Un votant qui a retiré tous ses cœurs mais laissé son prénom reste aussi dans la liste.
  const profil = new Map(profils.results.map(({ votant, modifie, ...p }) => [votant, p]));
  for (const p of profils.results) {
    if (!parVotant.has(p.votant)) parVotant.set(p.votant, { id: p.votant, coeurs: 0, premier: null, dernier: p.modifie, ips: new Set() });
  }

  // L'empreinte d'adresse ne sort pas d'ici : seulement une lettre commune aux votants qui la partagent.
  const lettres = new Map();
  const lettre = i => (i >= 26 ? lettre(Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + i % 26);
  const liste = [...parVotant.values()].sort((a, b) => b.dernier - a.dernier).map(({ ips, ...v }) => {
    const partagees = [...ips].filter(ip => parAdresse.get(ip).size > 1);
    for (const ip of partagees) if (!lettres.has(ip)) lettres.set(ip, lettre(lettres.size));
    return {
      ...v, prenom: null, email: null, reseau: null, pseudo: null, ...profil.get(v.id), bloque: bloque.has(v.id),
      adresses: partagees.map(ip => lettres.get(ip)).sort(),
      memeAdresse: Math.max(0, ...partagees.map(ip => parAdresse.get(ip).size)),
    };
  });

  // Les nouveaux votants de chaque jour : ceux dont le premier cœur gardé tombe ce jour-là.
  const n = new Map();
  for (const v of liste) if (v.premier !== null) n.set(jour(v.premier), (n.get(jour(v.premier)) || 0) + 1);
  let cumul = 0;
  const parJour = [...n.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([j, nouveaux]) => ({ jour: j, nouveaux, total: cumul += nouveaux }));

  return {
    resume: { votants: liste.filter(v => v.coeurs).length, coeurs: coeurs.results.length, bloques: bloque.size, aujourdhui: n.get(jour(maintenant())) || 0 },
    votants: liste, parJour,
  };
}

async function votant(env, id) {
  verifierVotant(id);
  const [coeurs, bloque, profil] = await env.DB.batch([
    env.DB.prepare('SELECT affiche, cree FROM retro_coeurs WHERE votant = ? ORDER BY cree').bind(id),
    env.DB.prepare('SELECT cree FROM retro_bloques WHERE votant = ?').bind(id),
    env.DB.prepare('SELECT prenom, email, reseau, pseudo FROM retro_profils WHERE votant = ?').bind(id),
  ]);
  if (!coeurs.results.length && !bloque.results.length && !profil.results.length) throw new Refus(404, 'votant inconnu');
  return {
    votant: { id, bloque: bloque.results.length > 0, prenom: null, email: null, reseau: null, pseudo: null, ...profil.results[0] },
    coeurs: coeurs.results.map(c => ({ ...c, nom: nomAffiche(c.affiche), titre: EMISSIONS[c.affiche]?.titre || nomAffiche(c.affiche) })),
  };
}

/* ---------- Supprimer, bloquer ---------- */

// Retire tous les cœurs des votants donnés, avec leur prénom et leur contact, puis recalcule les totaux — en un seul lot : tout s'applique ou rien.
// Bloquer les inscrit dans retro_bloques : leurs cœurs suivants sont refusés. Sans bloquer, ils peuvent revenir et
// repartent de zéro. Un votant déjà bloqué le reste : seul « Débloquer » le libère.
async function supprimer(env, b) {
  const ids = b.votants;
  if (!Array.isArray(ids) || !ids.length) throw new Refus(400, 'aucun votant');
  if (ids.length > SUPPRESSION_MAX) throw new Refus(400, `pas plus de ${SUPPRESSION_MAX} votants à la fois`);
  ids.forEach(verifierVotant);
  const bloquer = b.bloquer === true, t = maintenant();
  const uniques = [...new Set(ids)], marques = uniques.map(() => '?').join(',');
  const res = await env.DB.batch([
    env.DB.prepare(`DELETE FROM retro_coeurs WHERE votant IN (${marques})`).bind(...uniques),
    env.DB.prepare(`DELETE FROM retro_envois WHERE votant IN (${marques})`).bind(...uniques),
    env.DB.prepare(`DELETE FROM retro_profils WHERE votant IN (${marques})`).bind(...uniques),
    ...recalculerRetro(env.DB),
    ...(bloquer ? uniques.map(id => env.DB.prepare('INSERT INTO retro_bloques (votant, cree) VALUES (?, ?) ON CONFLICT DO NOTHING').bind(id, t)) : []),
  ]);
  const bloques = res.slice(5).reduce((s, r) => s + r.meta.changes, 0);
  return { ok: true, coeurs: res[0].meta.changes, votants: uniques.length, bloques };
}

async function debloquer(env, b) {
  verifierVotant(b.votant);
  const r = await env.DB.prepare('DELETE FROM retro_bloques WHERE votant = ?').bind(b.votant).run();
  if (!r.meta.changes) throw new Refus(404, 'votant pas bloqué');
  return { ok: true };
}

/* ---------- La rétro 2026 (DS-015) ---------- */

// Toutes les affiches, même sans cœur, la plus aimée d'abord ; à égalité, la plus ancienne d'abord, comme la page publique.
// « jours » : les cœurs encore posés, rangés par jour de pose (heure de Paris) ; un cœur retiré n'y est plus.
// « adresses » : combien d'adresses internet différentes derrière ces cœurs. Un repère, jamais le classement officiel ;
// les empreintes elles-mêmes ne sortent pas d'ici.
async function retro(env) {
  const [reg, totaux, resume, heures, adresses] = await env.DB.batch([
    lireEtat(env.DB),
    env.DB.prepare('SELECT affiche, n FROM retro_totaux'),
    env.DB.prepare('SELECT COUNT(*) AS coeurs, COUNT(DISTINCT votant) AS votants FROM retro_coeurs'),
    env.DB.prepare('SELECT affiche, cree / 3600 AS heure, COUNT(*) AS n FROM retro_coeurs GROUP BY affiche, heure'),
    env.DB.prepare('SELECT affiche, COUNT(DISTINCT ip) AS n FROM retro_coeurs GROUP BY affiche'),
  ]);
  const parAffiche = l => Object.fromEntries(l.map(r => [r.affiche, r.n]));
  const n = parAffiche(totaux.results), adr = parAffiche(adresses.results), jours = {};
  for (const h of heures.results) {
    const j = jour(h.heure * 3600), d = jours[h.affiche] ||= {};
    d[j] = (d[j] || 0) + h.n;
  }
  const affiches = AFFICHES.map(id => ({
    id, nom: nomAffiche(id), titre: nomAffiche(id), match: '', date: '', video: '', ...EMISSIONS[id],
    n: n[id] || 0, adresses: adr[id] || 0, jours: jours[id] || {},
  })).sort((a, b) => b.n - a.n || a.date.localeCompare(b.date));
  return { etat: etatDe(reg.results[0]), ...resume.results[0], lu: maintenant(), affiches };
}

async function changerEtat(env, b) {
  if (typeof b.etat !== 'string' || !Object.hasOwn(VALEURS, b.etat)) throw new Refus(400, 'etat : ouvert, clos ou revele');
  await env.DB.prepare(`INSERT INTO reglages (cle, valeur) VALUES ('retro_revelation', ?)
                        ON CONFLICT(cle) DO UPDATE SET valeur = excluded.valeur`).bind(VALEURS[b.etat]).run();
  return { ok: true, etat: b.etat };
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

function page(html, status) {
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
