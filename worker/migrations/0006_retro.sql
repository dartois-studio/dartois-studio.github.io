-- La rétrospective 2026 (lot L-racing-club-retro-2026, DS-015) : les cœurs du public sur les affiches de
-- l'année, page dartois.studio/racing-club/2026/. Un cœur par votant et par affiche ; les identifiants
-- d'affiches (ep01…ep41, ldc1…ldc6) sont vérifiés par le programme (src/retro.js), pas par la base : les
-- débriefs de Ligue des champions ne sont pas des miniatures des duels.

-- Les cœurs posés. votant = l'identifiant tiré au sort par le navigateur (celui des duels s'il existe).
-- ip = empreinte de l'adresse, jamais l'adresse elle-même.
CREATE TABLE retro_coeurs (
  votant  TEXT NOT NULL,
  affiche TEXT NOT NULL,
  ip      TEXT NOT NULL,
  cree    INTEGER NOT NULL,
  PRIMARY KEY (votant, affiche)
);
CREATE INDEX retro_coeurs_affiche ON retro_coeurs(affiche);

-- Le total de cœurs de chaque affiche, tenu à jour à chaque cœur (même raison que scores : ne pas tout
-- recompter à chaque visite).
CREATE TABLE retro_totaux (
  affiche TEXT PRIMARY KEY,
  n       INTEGER NOT NULL DEFAULT 0
);

-- Chaque cœur posé ou retiré, pour limiter les abus par heure et par jour ; nettoyé au fil de l'eau.
CREATE TABLE retro_envois (
  votant TEXT NOT NULL,
  ip     TEXT NOT NULL,
  cree   INTEGER NOT NULL
);
CREATE INDEX retro_envois_votant ON retro_envois(votant, cree);
CREATE INDEX retro_envois_ip ON retro_envois(ip, cree);

-- Les réglages du site, changés depuis le back-office. retro_revelation : 'non' pendant le vote, 'oui'
-- une fois le résultat révélé (vote clos).
CREATE TABLE reglages (
  cle    TEXT PRIMARY KEY,
  valeur TEXT NOT NULL
);
INSERT INTO reglages (cle, valeur) VALUES ('retro_revelation', 'non');
