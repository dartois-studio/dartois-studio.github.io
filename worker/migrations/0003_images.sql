-- Les images des miniatures (lot L-racing-club-podcast, DS-010). Décision du 11/12/2026, choisie par
-- Guillaume : elles sont rangées dans cette base, envoyées par le back-office, servies à la page par le
-- programme des votes à l'adresse /img/<nom>.
--
-- nom = un nom neuf à chaque envoi (ep04-1a2b3c4d.webp) : le navigateur peut garder une image sans
-- jamais la redemander, et une image remplacée change d'adresse. miniatures.image porte le nom en cours.
-- Les 36 miniatures de départ portent encore le nom de leur fichier de maquette, sans image ici : le
-- back-office les montre « sans image » jusqu'à l'import groupé (une seule fois, avant la mise en ligne).
CREATE TABLE images (
  nom       TEXT PRIMARY KEY,
  miniature TEXT NOT NULL REFERENCES miniatures(id),
  donnees   BLOB NOT NULL,
  cree      INTEGER NOT NULL
);
