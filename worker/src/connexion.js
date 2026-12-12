// Connexion au back-office par mot de passe (lot L-racing-club-podcast, DS-009). Décision du 12/12/2026,
// choisie par Guillaume : Cloudflare Access demande un moyen de paiement, même dans son offre gratuite.
// À part de src/admin.js pour être essayé seul : node test/connexion.mjs.
//
// Le mot de passe est le secret MOT_DE_PASSE du programme (tableau de bord Cloudflare ou
// « wrangler secret put »), jamais écrit dans le dépôt. Une connexion réussie pose un cookie de session
// signé avec ce mot de passe : le changer déconnecte tous les navigateurs.

export const MOT_DE_PASSE_MIN = 16;            // caractères ; en dessous, le programme refuse tout
export const SESSION_DUREE = 30 * 24 * 3600;   // secondes : une connexion tient 30 jours
export const COOKIE = 'rc_session';

const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');

async function signer(secret, texte) {
  const cle = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', cle, enc.encode(texte)));
}

// Même durée quel que soit l'endroit de la première différence.
function egaux(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

// On compare des empreintes de même longueur, pas les textes : la durée ne dit rien du mot de passe.
export async function motDePasseJuste(secret, propose) {
  if (typeof propose !== 'string' || !propose || propose.length > 200) return false;
  return egaux(await signer(secret, 'mdp.' + propose), await signer(secret, 'mdp.' + secret));
}

// Valeur du cookie : « fin.signature », fin en secondes depuis 1970.
export async function creerSession(secret, maintenant) {
  const fin = maintenant + SESSION_DUREE;
  return `${fin}.${await signer(secret, 'session.' + fin)}`;
}

export async function sessionValide(secret, valeur, maintenant) {
  const m = /^(\d{10})\.([0-9a-f]{64})$/.exec(valeur || '');
  if (!m) return false;
  const fin = Number(m[1]);
  if (fin <= maintenant || fin > maintenant + SESSION_DUREE) return false;
  return egaux(m[2], await signer(secret, 'session.' + fin));
}

export function lireCookie(req, nom) {
  for (const morceau of (req.headers.get('Cookie') || '').split(';')) {
    const i = morceau.indexOf('=');
    if (i > 0 && morceau.slice(0, i).trim() === nom) return morceau.slice(i + 1).trim();
  }
  return null;
}

// Les essais ratés sont comptés par adresse, gardée sous forme d'empreinte (jamais l'adresse elle-même).
export async function empreinteAdresse(secret, ip) {
  return (await signer(secret, 'ip.' + ip)).slice(0, 24);
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Le champ « utilisateur » caché permet au navigateur d'enregistrer le mot de passe pour ce site.
export function pageConnexion(message = '') {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Connexion · Back-office Racing Club Podcast</title>
<style>
:root{--ink:#141212;--ink2:#1e1b1b;--line:#3a3434;--cream:#f4ecdf;--mute:#a39a8f;--gold:#f6d40c;--red-hi:#ff4d5e}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--ink);color:var(--cream);font:16px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;padding:20px}
form{width:100%;max-width:360px;background:var(--ink2);border:1px solid var(--line);border-radius:14px;padding:24px;display:grid;gap:14px}
h1{margin:0;font-size:20px} h1 em{color:var(--gold);font-style:normal}
label{display:grid;gap:6px;color:var(--mute);font-size:14px}
input{font:inherit;background:var(--ink);color:var(--cream);border:1px solid var(--line);border-radius:8px;padding:10px 12px}
input:focus{outline:none;border-color:var(--gold)}
button{font:inherit;font-weight:700;border:0;border-radius:8px;background:var(--gold);color:var(--ink);padding:10px 12px;cursor:pointer}
.msg{margin:0;color:var(--red-hi)}
</style>
</head>
<body>
<form method="post" action="/connexion">
  <h1>Back-office · <em>Racing Club Podcast</em></h1>
  ${message ? `<p class="msg" role="alert">${esc(message)}</p>` : ''}
  <input type="text" name="utilisateur" value="guillaume" autocomplete="username" hidden>
  <label>Mot de passe
    <input type="password" name="mot_de_passe" autocomplete="current-password" required autofocus>
  </label>
  <button type="submit">Entrer</button>
</form>
</body>
</html>`;
}
