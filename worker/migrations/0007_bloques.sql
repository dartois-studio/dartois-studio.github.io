-- Les votants des ♥ bloqués au back-office (lot L-racing-club-vote-coeurs, DS-019). Jusqu'ici, seul un joueur de
-- duels pouvait être bloqué (colonne bloque de votants) : un votant qui n'avait posé que des cœurs n'avait pas de
-- ligne à marquer. Une ligne ici = ses cœurs sont refusés.
CREATE TABLE retro_bloques (
  votant TEXT PRIMARY KEY,
  cree   INTEGER NOT NULL
);

-- Les joueurs de duels déjà bloqués le restent pour les cœurs.
INSERT INTO retro_bloques (votant, cree) SELECT id, cree FROM votants WHERE bloque = 1;
