-- Instagram et X ensemble (demande de Guillaume du 31/12/2026, DS-045) : une colonne par réseau, sans le @, à la place du
-- couple reseau + pseudo. Les pseudos déjà donnés sont recopiés ; les deux anciennes colonnes restent, vides pour tout
-- nouvel envoi. À appliquer avant de déployer les deux programmes, et ceux-ci avant la page.
ALTER TABLE retro_profils ADD COLUMN instagram TEXT;
ALTER TABLE retro_profils ADD COLUMN x TEXT;
UPDATE retro_profils SET instagram = pseudo WHERE reseau = 'instagram';
UPDATE retro_profils SET x = pseudo WHERE reseau = 'x';
