# L-racing-club-mobile · Racing Club Podcast — retouches téléphone

_dartois-studio — page de lot dérivée de `suivi.json` le 12/12/2026 21:38. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Mergé — à déployer · Facile · branche `lot/racing-club-mobile` · PR #3 (ouverte) · 0 ticket(s) ouvert(s) · 100 % fait (1/1 points)_

Parcours : ~~Modifié~~ → ~~Rangé (commit)~~ → ~~Envoyé (push)~~ → ~~Proposé (PR)~~ → **[ Intégré (merge) ]** → Déployé (déploiement) → Terminé

## Reprise (2026-12-12)

- **Arrêt** — Lot soldé dans la PR #3, sur le feu vert de Guillaume : DS-013 Fait, lot à Mergé — à déployer. Essayé en 360 × 603 sur la base locale, pas encore sur téléphone.
- **Reste** — 1) Guillaume intègre la PR #3 : GitHub Pages met la page en ligne. 2) Il essaie sur son téléphone : les deux miniatures du duel visibles sans défiler, la fenêtre d'un prix entière avec ses choix des duels en tête. 3) Il marque le lot Déployé.

## But

Corriger ce que Guillaume a relevé le 12/12/2026 en essayant la page en ligne sur son téléphone : les deux miniatures du duel visibles sans faire défiler, et la liste d'un prix montrée entière, ses choix des duels en tête. Le lot se clôt quand la page en ligne le fait sur téléphone.

## Tickets ouverts (0)

_Aucun._

## Livrés (1)

- DS-013 · Fait — Page de vote sur téléphone : duel entier à l'écran, liste d'un prix dépliée, choix des duels en tête

## Décisions (2)

- 📌 2026-12-12 — Téléphone : la largeur des deux miniatures du duel suit la hauteur d'écran qui reste sous le haut du duel (jamais moins de 62 % de la largeur), et le bandeau « Dernier épisode » est aminci. Rien ne change sur ordinateur.
- 📌 2026-12-12 — Fenêtre d'un prix : plus de bouton « Voir les autres », toutes les miniatures montrées d'office, deux colonnes sur téléphone. En tête, celles que l'auditeur a choisies dans un duel (un match nul ne compte pas), gardées par le navigateur d'une visite à l'autre (clé racing-club-choisies).
