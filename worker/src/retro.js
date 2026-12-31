// La rétrospective 2026 du Racing Club Podcast (lot L-racing-club-retro-2026, DS-015), page
// dartois.studio/racing-club/ : le public donne des cœurs aux affiches de l'année, un par personne et par
// affiche, autant d'affiches qu'il veut. Partagé par le programme des votes (src/index.js) et le back-office
// (src/admin.js).

// Les 50 affiches de la rétro : les 43 épisodes, les 6 débriefs de Ligue des champions et le Top 5 (ajoutés le 23/12/2026 : ep43, top5). Mêmes identifiants
// que la page (racing-club/index.html, onglet Rétro depuis DS-016) : un cœur ne se pose que sur l'une d'elles.
export const AFFICHES = [
  ...Array.from({ length: 43 }, (_, i) => 'ep' + String(i + 1).padStart(2, '0')),
  ...Array.from({ length: 6 }, (_, i) => 'ldc' + (i + 1)),
  'top5',
];

export const nomAffiche = id => id === 'top5' ? 'Top 5' : id.startsWith('ldc') ? `Ligue des champions · J${id.slice(3)}` : `Épisode ${+id.slice(2)}`;

// L'état du vote, choisi par Guillaume au back-office (décision du 13/12/2026 ; « clos » ajouté par DS-044) :
//   ouvert  les cœurs sont acceptés, les totaux cachés ;
//   clos    plus aucun cœur posé ni retiré, les totaux toujours cachés : le classement montré dans l'émission est
//           celui qui sera révélé ;
//   revele  vote clos, et la page publique montre le résultat.
// Gardé dans le réglage retro_revelation, sans migration : 'non', 'clos' ou 'oui'.
export const VALEURS = { ouvert: 'non', clos: 'clos', revele: 'oui' };
export const lireEtat = db => db.prepare("SELECT valeur FROM reglages WHERE cle = 'retro_revelation'");
export const etatDe = ligne => Object.keys(VALEURS).find(e => VALEURS[e] === ligne?.valeur) || 'ouvert';
// À mettre dans l'écriture d'un cœur : un cœur en route au moment de la clôture ne s'écrit pas après elle.
export const SI_OUVERT = "NOT EXISTS (SELECT 1 FROM reglages WHERE cle = 'retro_revelation' AND valeur IN ('clos', 'oui'))";

// Les votants bloqués au back-office (DS-019, migration 0007) : leurs cœurs sont refusés.
export const estBloque = (db, votant) => db.prepare('SELECT 1 AS x FROM retro_bloques WHERE votant = ?').bind(votant);

// Le total d'une affiche, recompté à partir des cœurs gardés (index retro_coeurs_affiche) : juste même si deux
// demandes du même votant se croisent.
export const recompterAffiche = (db, affiche) => db.prepare(
  `INSERT INTO retro_totaux (affiche, n) VALUES (?, (SELECT COUNT(*) FROM retro_coeurs WHERE affiche = ?))
   ON CONFLICT(affiche) DO UPDATE SET n = excluded.n`).bind(affiche, affiche);

// Tous les totaux, après une suppression au back-office.
export function recalculerRetro(db) {
  return [
    db.prepare('DELETE FROM retro_totaux'),
    db.prepare('INSERT INTO retro_totaux (affiche, n) SELECT affiche, COUNT(*) FROM retro_coeurs GROUP BY affiche'),
  ];
}
