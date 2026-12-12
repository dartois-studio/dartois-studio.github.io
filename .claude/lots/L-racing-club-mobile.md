# L-racing-club-mobile · Racing Club Podcast — retouches téléphone

_dartois-studio — page de lot dérivée de `suivi.json` le 12/12/2026 21:09. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · Facile · branche `lot/racing-club-mobile` · 1 ticket(s) ouvert(s) · 0 % fait (0/2 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## But

Corriger ce que Guillaume a relevé le 12/12/2026 en essayant la page en ligne sur son téléphone : les deux miniatures du duel visibles sans faire défiler, et la liste d'un prix montrée entière, ses choix des duels en tête. Le lot se clôt quand la page en ligne le fait sur téléphone.

## Tickets ouverts (1)

- DS-013 · P2 · En cours · L-racing-club-mobile — Page de vote sur téléphone : duel entier à l'écran, liste d'un prix dépliée, choix des duels en tête

  Relevé par Guillaume le 12/12/2026 sur son téléphone, page en ligne. (1) Duel : la seconde miniature sortait de l'écran — le bandeau « Dernier épisode » l'avait poussée. (2) Fenêtre d'un prix : le bouton « Voir les 32 autres miniatures » fait perdre du temps, tout montrer d'office. (3) Mettre en premier les miniatures choisies dans un duel. Fait : largeur des miniatures du duel calculée sur la hauteur d'écran restante, bandeau aminci, liste entière en deux colonnes, choix des duels en tête (gardés d'une visite à l'autre). Essayé en 360 × 603 sur la base locale.


## Décisions (2)

- 📌 2026-12-12 — Téléphone : la largeur des deux miniatures du duel suit la hauteur d'écran qui reste sous le haut du duel (jamais moins de 62 % de la largeur), et le bandeau « Dernier épisode » est aminci. Rien ne change sur ordinateur.
- 📌 2026-12-12 — Fenêtre d'un prix : plus de bouton « Voir les autres », toutes les miniatures montrées d'office, deux colonnes sur téléphone. En tête, celles que l'auditeur a choisies dans un duel (un match nul ne compte pas), gardées par le navigateur d'une visite à l'autre (clé racing-club-choisies).
