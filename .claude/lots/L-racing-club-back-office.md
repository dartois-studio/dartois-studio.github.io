# L-racing-club-back-office · Racing Club — le back-office refait autour du classement

_dartois-studio — page de lot dérivée de `suivi.json` le 31/12/2026 18:23. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Mergé — à déployer · Difficile · branche `lot/racing-club-back-office` · PR #25 (ouverte) · 0 ticket(s) ouvert(s) · 100 % fait (8/8 points)_

Parcours : ~~Modifié~~ → ~~Rangé (commit)~~ → ~~Envoyé (push)~~ → ~~Proposé (PR)~~ → **[ Intégré (merge) ]** → Déployé (déploiement) → Terminé

## But

Voir d'un coup d'œil quelles vignettes gagnent, et montrer le classement global en fin d'émission. Le lot se clôt quand le back-office est redéployé.

## Tickets ouverts (0)

_Aucun._

## Livrés (3)

- DS-041 · Fait — Back-office : l'écran Classement, avec les vignettes
- DS-042 · Fait — Back-office : présenter le classement en plein écran
- DS-043 · Fait — Back-office : Votants et Visuels refaits, bouton Masquer

## Décisions (3)

- 📌 2026-12-31 — « Présenter » montre le classement dans l'émission sans rien ouvrir au public ; « Révéler au public » reste un geste à part. La page publique ne change pas : Top 10 et coup de cœur de chaque mois, comme décidé le 14/12/2026.
- 📌 2026-12-31 — Le masquage est un choix retenu par le navigateur, pas un écran caché à chaque ouverture : voir le classement est l'usage principal.
- 📌 2026-12-31 — Pas de migration de base. Mise en ligne : npx wrangler deploy -c wrangler.admin.toml depuis worker/, par Guillaume.
