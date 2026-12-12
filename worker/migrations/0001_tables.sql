-- Base des votes du Racing Club Podcast (lot L-racing-club-podcast, DS-005).
-- Les dates sont en secondes depuis 1970 (heure universelle).
--
-- Le classement et les Racing Awards se lisent dans des COMPTEURS (scores, palmares) tenus à jour à
-- chaque vote, et non en recomptant tous les votes à chaque visite : l'offre gratuite de D1 permet
-- 5 millions de lignes lues par jour, qu'un recomptage épuiserait en quelques centaines de visites.
-- Le back-office (DS-009) recalculera ces compteurs après une suppression.

-- Les miniatures du site. id = 'ep04', ep = numéro d'épisode. active = 0 : retirée du site.
CREATE TABLE miniatures (
  id      TEXT PRIMARY KEY,
  ep      INTEGER NOT NULL UNIQUE,
  titre   TEXT NOT NULL,
  image   TEXT NOT NULL,
  lien    TEXT,
  active  INTEGER NOT NULL DEFAULT 1,
  ajoutee INTEGER NOT NULL
);

-- Le championnat : matchs joués, victoires, nuls, défaites, exploits (+1 point chacun).
CREATE TABLE scores (
  miniature TEXT PRIMARY KEY REFERENCES miniatures(id),
  j INTEGER NOT NULL DEFAULT 0,
  v INTEGER NOT NULL DEFAULT 0,
  n INTEGER NOT NULL DEFAULT 0,
  d INTEGER NOT NULL DEFAULT 0,
  x INTEGER NOT NULL DEFAULT 0
);

-- Les votants, sans inscription : un identifiant tiré au sort par le navigateur et un pseudo.
-- ip = empreinte de l'adresse (jamais l'adresse elle-même), pour limiter les abus.
CREATE TABLE votants (
  id     TEXT PRIMARY KEY,
  pseudo TEXT NOT NULL,
  ip     TEXT NOT NULL,
  cree   INTEGER NOT NULL,
  bloque INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX votants_ip ON votants(ip, cree);

-- Un duel voté. gagnant = NULL : match nul (« Impossible de choisir »).
-- paire = les deux miniatures dans l'ordre alphabétique : un votant ne joue jamais deux fois le même duel.
CREATE TABLE duels (
  id      INTEGER PRIMARY KEY,
  votant  TEXT NOT NULL REFERENCES votants(id),
  gauche  TEXT NOT NULL REFERENCES miniatures(id),
  droite  TEXT NOT NULL REFERENCES miniatures(id),
  gagnant TEXT REFERENCES miniatures(id),
  exploit INTEGER NOT NULL DEFAULT 0,
  paire   TEXT NOT NULL,
  ip      TEXT NOT NULL,
  cree    INTEGER NOT NULL
);
CREATE UNIQUE INDEX duels_paire ON duels(votant, paire);
CREATE INDEX duels_ip ON duels(ip, cree);

-- Le podium et les prix d'un votant : un choix par médaille ou prix, le dernier envoyé fait foi.
-- prix : or, argent, bronze (le podium), image, drole, seum, titre, ref (les prix).
CREATE TABLE choix (
  votant    TEXT NOT NULL REFERENCES votants(id),
  prix      TEXT NOT NULL,
  miniature TEXT NOT NULL REFERENCES miniatures(id),
  cree      INTEGER NOT NULL,
  PRIMARY KEY (votant, prix)
);

-- Les Racing Awards du public : nombre de voix par prix et par miniature.
CREATE TABLE palmares (
  prix      TEXT NOT NULL,
  miniature TEXT NOT NULL REFERENCES miniatures(id),
  voix      INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (prix, miniature)
);
