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

// La révélation (décision du 13/12/2026) : Guillaume choisit le moment, par un bouton du back-office. Avant,
// la page est en version « vote » et les totaux de cœurs restent cachés ; après, le vote est clos et la
// même adresse montre l'affiche n° 1.
export const lireRevelation = db => db.prepare("SELECT valeur FROM reglages WHERE cle = 'retro_revelation'");
export const estRevelee = ligne => !!ligne && ligne.valeur === 'oui';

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
