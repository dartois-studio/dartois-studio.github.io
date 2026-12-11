// Essai de la vérification du jeton Cloudflare Access (src/acces.js), sans réseau : une paire de clés
// tirée ici joue le rôle d'Access. Usage : node test/acces.mjs
import { verifierJeton } from '../src/acces.js';

let ok = 0, ko = 0;
const verifier = (nom, cond) => { if (cond) { ok++; console.log('  ✔ ' + nom); } else { ko++; console.log('  ✘ ' + nom); } };

const b64 = x => Buffer.from(x).toString('base64url');
async function paire(kid) {
  const k = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
  const pub = await crypto.subtle.exportKey('jwk', k.publicKey);
  return { prive: k.privateKey, jwk: { kid, kty: 'RSA', alg: 'RS256', use: 'sig', n: pub.n, e: pub.e } };
}
async function jeton(prive, kid, contenu, alg = 'RS256') {
  const h = b64(JSON.stringify({ alg, kid, typ: 'JWT' })), p = b64(JSON.stringify(contenu));
  const s = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', prive, new TextEncoder().encode(`${h}.${p}`));
  return `${h}.${p}.${b64(new Uint8Array(s))}`;
}

const ISS = 'https://equipe-essai.cloudflareaccess.com', AUD = 'aud-essai';
const maintenant = Math.floor(Date.now() / 1000);
const bon = { iss: ISS, aud: [AUD], email: 'essai@example.com', exp: maintenant + 600, iat: maintenant };
const A = await paire('cle-a'), B = await paire('cle-b');
const cles = [A.jwk];
const essai = (j, extra = {}) => verifierJeton(j, { iss: ISS, aud: AUD, cles, ...extra });

console.log('\nJeton Cloudflare Access');
verifier('jeton valide accepté', await essai(await jeton(A.prive, 'cle-a', bon)));
verifier('aud en simple texte accepté', await essai(await jeton(A.prive, 'cle-a', { ...bon, aud: AUD })));
verifier('expiré : refusé', !await essai(await jeton(A.prive, 'cle-a', { ...bon, exp: maintenant - 1 })));
verifier('sans date d\'expiration : refusé', !await essai(await jeton(A.prive, 'cle-a', { ...bon, exp: undefined })));
verifier('autre application (aud) : refusé', !await essai(await jeton(A.prive, 'cle-a', { ...bon, aud: ['autre'] })));
verifier('autre équipe (iss) : refusé', !await essai(await jeton(A.prive, 'cle-a', { ...bon, iss: 'https://pirate.cloudflareaccess.com' })));
verifier('signé par une clé inconnue : refusé', !await essai(await jeton(B.prive, 'cle-b', bon)));
verifier('clé inconnue sous un nom connu : refusé', !await essai(await jeton(B.prive, 'cle-a', bon)));
const j = await jeton(A.prive, 'cle-a', bon), [h, , s] = j.split('.');
verifier('contenu modifié après signature : refusé', !await essai(`${h}.${b64(JSON.stringify({ ...bon, email: 'autre@example.com' }))}.${s}`));
verifier('algorithme « none » : refusé', !await essai(`${b64(JSON.stringify({ alg: 'none', kid: 'cle-a' }))}.${b64(JSON.stringify(bon))}.`));
verifier('texte quelconque : refusé', !await essai('pas-un-jeton'));

console.log(`\n${ok} vérifications réussies, ${ko} en échec.`);
process.exit(ko ? 1 : 0);
