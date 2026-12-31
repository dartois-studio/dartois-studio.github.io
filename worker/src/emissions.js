// Titre, match, date et vidéo de chaque affiche, pour le back-office (DS-041). La seule liste est celle de la page
// publique, racing-club/2026/donnees.js : elle est embarquée au déploiement, donc une émission ajoutée là-bas demande
// de redéployer le back-office (comme AFFICHES dans src/retro.js).
import donnees from '../../racing-club/2026/donnees.js';

const { D, X } = donnees;
export const EMISSIONS = Object.fromEntries([
  ...D.map(([n, date, , match, titre, video]) => ['ep' + String(n).padStart(2, '0'), { titre, match, date, video }]),
  ...X.map(([id, titre, date, , match, video]) => [id, { titre, match, date, video }]),
]);
