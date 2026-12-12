// Recalcul des compteurs du championnat (scores) et des Racing Awards (palmares) à partir des votes
// gardés (duels, choix). Lot L-racing-club-podcast, DS-009 : après une suppression au back-office, les
// votes retirés sortent du classement et des prix.
//
// Les compteurs sont d'ordinaire tenus à jour vote par vote (src/index.js) ; ce recalcul relit tous les
// votes : réservé au back-office, jamais à une visite de la page. L'exploit de chaque duel reste celui
// décidé au moment du vote.

export function recalculer(db) {
  return [
    db.prepare('DELETE FROM scores'),
    db.prepare(`INSERT INTO scores (miniature, j, v, n, d, x)
                SELECT miniature, COUNT(*), SUM(v), SUM(n), SUM(d), SUM(x) FROM (
                  SELECT gauche AS miniature, (gagnant IS gauche) AS v, (gagnant IS NULL) AS n,
                         (gagnant IS droite) AS d, CASE WHEN gagnant IS gauche THEN exploit ELSE 0 END AS x
                  FROM duels
                  UNION ALL
                  SELECT droite, (gagnant IS droite), (gagnant IS NULL),
                         (gagnant IS gauche), CASE WHEN gagnant IS droite THEN exploit ELSE 0 END
                  FROM duels
                ) GROUP BY miniature`),
    db.prepare('DELETE FROM palmares'),
    db.prepare(`INSERT INTO palmares (prix, miniature, voix)
                SELECT prix, miniature, COUNT(*) FROM choix GROUP BY prix, miniature`),
  ];
}
