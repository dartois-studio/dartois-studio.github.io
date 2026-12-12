-- Les envois du podium et des prix (lot L-racing-club-podcast, DS-011) : un par demande qui change
-- quelque chose, pour limiter leur nombre par votant et par adresse sur une heure glissante.
-- La table choix ne suffit pas : elle garde un seul choix par prix, réécrit à chaque changement.
-- Chaque votant n'y garde que sa dernière heure (src/index.js efface le reste à chaque envoi).
-- Pas de lien vers votants : le back-office supprime un votant sans avoir à passer ici.
CREATE TABLE envois_prix (
  votant TEXT NOT NULL,
  ip     TEXT NOT NULL,
  cree   INTEGER NOT NULL
);
CREATE INDEX envois_prix_votant ON envois_prix(votant, cree);
CREATE INDEX envois_prix_ip ON envois_prix(ip, cree);
