-- Le prénom des votants des ♥ (demande de Guillaume du 31/12/2026), avec un e-mail et un pseudo Instagram ou X
-- facultatifs. Donnés après coup : un votant sans ligne ici a voté sans se nommer. Lus au back-office seulement, jamais
-- par la page publique ; effacés par le votant lui-même ou en retirant ses cœurs au back-office.
CREATE TABLE retro_profils (
  votant  TEXT PRIMARY KEY,
  prenom  TEXT NOT NULL,
  email   TEXT,
  reseau  TEXT,              -- 'instagram' ou 'x', NULL sans pseudo
  pseudo  TEXT,              -- sans le @
  cree    INTEGER NOT NULL,
  modifie INTEGER NOT NULL
);
