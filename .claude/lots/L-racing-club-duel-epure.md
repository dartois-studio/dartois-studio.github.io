# L-racing-club-duel-epure · Racing Club Podcast — écran du duel épuré

_dartois-studio — page de lot dérivée de `suivi.json` le 12/12/2026 21:49. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Mergé — à déployer · Moyen · branche `lot/racing-club-duel-epure` · PR #4 (ouverte) · 0 ticket(s) ouvert(s) · 100 % fait (2/2 points)_

Parcours : ~~Modifié~~ → ~~Rangé (commit)~~ → ~~Envoyé (push)~~ → ~~Proposé (PR)~~ → **[ Intégré (merge) ]** → Déployé (déploiement) → Terminé

## Reprise (2026-12-12)

- **Arrêt** — Lot soldé dans la PR #4, sur le feu vert de Guillaume : DS-014 Fait, lot à Mergé — à déployer. Titre remis en Bowlby One, « Impossible de choisir » en bouton contour. Essayé en 360 × 603 et 1280 × 800 sur la base locale, pas encore sur téléphone.
- **Reste** — 1) Guillaume intègre la PR #4 : GitHub Pages met la page en ligne. 2) Il essaie sur son téléphone : les deux miniatures et « Impossible de choisir » visibles sans défiler. 3) Il marque le lot Déployé.

## But

Retour de Guillaume du 12/12/2026 après DS-013 : la retouche marche sur téléphone mais rogne les miniatures. Refaire l'écran du duel sur téléphone en design moderne, avec moins de textes et d'éléments, les miniatures en pleine largeur (328 px). Le lot se clôt quand la page en ligne le fait sur son téléphone.

## Tickets ouverts (0)

_Aucun._

## Livrés (1)

- DS-014 · Fait — Écran du duel épuré sur téléphone (piste A)

## Décisions (4)

- 📌 2026-12-12 — Trois pistes maquettées dans maquettes/racing-club/duel-mobile.html (A Épuré, B Bord à bord, C Au pouce) ; Guillaume retient A · Épuré. En haut seulement le logo et S'abonner (disque Dartois Studio et sous-titre retirés de l'en-tête) ; une question courte « Laquelle est la meilleure ? » avec « 1/18 » à droite ; un fil de progression en 18 segments à la place des points ; les deux miniatures en cartes arrondies de 328 px ; « Impossible de choisir » en simple lien sous le duel ; le bandeau « Dernier épisode » sous le duel ; pseudo et « Arrêter là » hors de l'écran du duel. La retouche de largeur de DS-013 (ajusterDuel, --hors-duel) est à retirer.
- 📌 2026-12-12 — Après comparaison sur une maquette (vraie page, avant/après en 1280 × 800), Guillaume retient l'épuré aussi sur ordinateur : miniatures côte à côte, sans VS ni titres. Il demande aussi d'alléger les textes sous le duel (trop de styles, mauvaise hiérarchie) : dernier vote en une ligne de texte sans pastilles ni libellé, rappel du clavier retiré, pseudo et « Arrêter là » sur une seule ligne discrète.
- 📌 2026-12-12 — Le titre « Laquelle est la meilleure ? » reprend sa typographie d'avant DS-014 (Bowlby One, en capitales, « la meilleure » en doré), en plus petit : l'épuré en texte courant lui faisait perdre son caractère.
- 📌 2026-12-12 — « Impossible de choisir » quitte le simple lien gris, trop caché pour ce qui reste un choix : bouton contour (pilule à bord fin, texte crème, bord doré au survol), centré sous le duel.
