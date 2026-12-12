// Range les 36 images de la maquette dans la base d'essai LOCALE, par le back-office lancé sur
// l'ordinateur (npm run admin:dev, port 8788) — comme le fait son bouton « Importer des images… ».
// Sans cela, la page essayée en local n'a pas d'images. Usage : npm run images:locales
//
// En ligne, les images s'importent une fois, dans le navigateur, par le bouton « Importer des images… »
// (onglet Miniatures) : le mot de passe du back-office en ligne n'est connu que de Guillaume.
import { readFileSync } from 'node:fs';
import { seConnecter } from './outils-admin.mjs';

const ADMIN = process.env.ADMIN || 'http://127.0.0.1:8788';
const DOSSIER = new URL('../../maquettes/racing-club/miniatures/', import.meta.url);
const Cookie = await seConnecter(ADMIN);

const { miniatures } = await (await fetch(ADMIN + '/api/miniatures', { headers: { Cookie } })).json();
let faits = 0, deja = 0;
for (const m of miniatures) {
  if (m.image) { deja++; continue; }
  const fichier = `Youtube_Thumbnail_Ep${String(m.ep).padStart(2, '0')}.webp`;
  let octets;
  try { octets = readFileSync(new URL(fichier, DOSSIER)); } catch { console.log(`  — ép. ${m.ep} : pas de fichier ${fichier}`); continue; }
  const fd = new FormData();
  fd.append('id', m.id);
  fd.append('image', new Blob([octets]), fichier);
  const r = await fetch(ADMIN + '/api/miniature/image', { method: 'POST', headers: { Origin: ADMIN, Cookie }, body: fd });
  if (r.ok) faits++;
  else console.log(`  ✘ ép. ${m.ep} : ${(await r.json().catch(() => ({}))).erreur || r.status}`);
}
console.log(`${faits} image(s) rangée(s) dans la base d'essai, ${deja} déjà là.`);
