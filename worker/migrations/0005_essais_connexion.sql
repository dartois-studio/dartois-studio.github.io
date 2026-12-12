-- Les essais de connexion ratés au back-office (lot L-racing-club-podcast, DS-009, décision du 12/12/2026 :
-- mot de passe au lieu de Cloudflare Access). Au plus 10 par heure et par adresse : au-delà, même le bon
-- mot de passe est refusé pendant une heure. ip = empreinte de l'adresse (src/connexion.js), jamais
-- l'adresse elle-même. src/admin.js efface les lignes de plus d'une heure à chaque essai raté.
CREATE TABLE essais_connexion (
  ip   TEXT NOT NULL,
  cree INTEGER NOT NULL
);
CREATE INDEX essais_connexion_ip ON essais_connexion(ip, cree);
