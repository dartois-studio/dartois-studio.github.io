// Connexion au back-office lancé sur l'ordinateur, pour les essais et scripts locaux.
// Le mot de passe local est celui que « npm run admin:dev » passe (package.json) ; il n'ouvre jamais
// le back-office en ligne, qui a son propre secret MOT_DE_PASSE.
export const MOT_DE_PASSE_LOCAL = process.env.MOT_DE_PASSE || 'essai-local-du-back-office';

// Renvoie l'en-tête Cookie à joindre aux demandes suivantes.
export async function seConnecter(base, motDePasse = MOT_DE_PASSE_LOCAL, ip) {
  const h = { Origin: base, 'Content-Type': 'application/x-www-form-urlencoded' };
  if (ip) h['CF-Connecting-IP'] = ip;
  const r = await fetch(base + '/connexion', {
    method: 'POST', headers: h, redirect: 'manual',
    body: new URLSearchParams({ utilisateur: 'guillaume', mot_de_passe: motDePasse }),
  });
  const cookie = (r.headers.get('set-cookie') || '').split(';')[0];
  if (r.status !== 303 || !cookie) throw new Error(`connexion au back-office refusée (${r.status})`);
  return cookie;
}
