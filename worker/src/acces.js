// Vérification du jeton de Cloudflare Access (lot L-racing-club-podcast, DS-009), à part de src/admin.js
// pour être essayée seule : node test/acces.mjs.

// Un jeton Access (JWT signé RS256) : bonne signature, bon émetteur, bonne application (aud), pas expiré.
export async function verifierJeton(jeton, { iss, aud, cles, maintenant = Date.now() / 1000 }) {
  try {
    const [h, p, s] = String(jeton).split('.');
    if (!h || !p || !s) return false;
    const entete = JSON.parse(texte64(h)), contenu = JSON.parse(texte64(p));
    if (entete.alg !== 'RS256') return false;
    const jwk = cles.find(k => k.kid === entete.kid);
    if (!jwk) return false;
    const cle = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const signee = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', cle, octets64(s), new TextEncoder().encode(`${h}.${p}`));
    if (!signee) return false;
    const auds = Array.isArray(contenu.aud) ? contenu.aud : [contenu.aud];
    return contenu.iss === iss && auds.includes(aud) && typeof contenu.exp === 'number' && contenu.exp > maintenant
      && !(typeof contenu.nbf === 'number' && contenu.nbf > maintenant + 60);
  } catch {
    return false;
  }
}
const octets64 = b => Uint8Array.from(atob(b.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b.length + 3) % 4)), c => c.charCodeAt(0));
const texte64 = b => new TextDecoder().decode(octets64(b));
