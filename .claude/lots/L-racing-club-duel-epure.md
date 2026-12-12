# L-racing-club-duel-epure · Racing Club Podcast — écran du duel épuré

_dartois-studio — page de lot dérivée de `suivi.json` le 12/12/2026 21:46. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · Moyen · branche `lot/racing-club-duel-epure` · 1 ticket(s) ouvert(s) · 0 % fait (0/2 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-12)

- **Arrêt** — DS-014 codé, essayé et rangé (commit), pas envoyé : racing-club-podcast/index.html épuré à toutes les tailles (HTML du duel simplifié, bloc CSS « 1. Le duel, épuré », dernier vote en texte, ligne pseudo · Arrêter là, bandeau Dernier épisode après #jouer, ajusterDuel retiré). Mesuré sur la base locale : 360 × 603, lien à 538 px ; 1280 × 800, miniatures de 572 px et duel entier visible ; console sans erreur.
- **Reste** — 1) Remettre au titre sa typo d'avant (décision du lot) : <em> autour de « la meilleure » dans le h1 de #stDuel, .intro h1 en Bowlby One capitales, taille réduite. 2) Réessayer en 360 × 603 (lien visible sans défiler) et 1280 × 800, base locale (CLAUDE.md du dépôt). 3) Ranger, envoyer, PR du lot avec clôture (DS-014 Fait, lot Mergé — à déployer).

## But

Retour de Guillaume du 12/12/2026 après DS-013 : la retouche marche sur téléphone mais rogne les miniatures. Refaire l'écran du duel sur téléphone en design moderne, avec moins de textes et d'éléments, les miniatures en pleine largeur (328 px). Le lot se clôt quand la page en ligne le fait sur son téléphone.

## Tickets ouverts (1)

- DS-014 · P2 · En cours · L-racing-club-duel-epure · Moyen (conseillé : Sonnet 5.5) — Écran du duel épuré sur téléphone (piste A)

  Appliquer la piste A · Épuré (maquettes/racing-club/duel-mobile.html, choisie par Guillaume le 12/12/2026) à racing-club-podcast/index.html, sur téléphone (≤ 760 px). Retirer la retouche de largeur de DS-013 (ajusterDuel, --hors-duel, .pic à 62 %) : les miniatures reprennent toute la largeur. Garder le reste de DS-013 (fenêtre d'un prix). Essayer en 360 × 603 (zone visible du téléphone de Guillaume) : la seconde miniature et le lien « Impossible de choisir » visibles sans défiler. Sur ordinateur : à demander à Guillaume s'il veut aussi l'épurer. Fait, à toutes les tailles (Guillaume a retenu l'épuré aussi sur ordinateur) : en-tête réduit au logo, aux liens et à S'abonner (disque Dartois Studio et sous-titre retirés) ; question courte avec « Duel 1 / 18 » à droite ; fil de 18 segments ; miniatures en cartes arrondies sans bordure, côte à côte sur ordinateur (jusqu'à 1400 px de large), l'une sous l'autre en 328 px sur téléphone ; « VS », titres et rappel du clavier retirés (les touches ← → ↓ se lisent au survol) ; « Impossible de choisir » en simple lien. Sous le duel, une ligne de texte sans pastilles pour le dernier vote (« Ép. 41 ▼ 1 », estompée au duel suivant), puis une ligne « pseudo · changer de pseudo · Arrêter là » ; bandeau « Dernier épisode » déplacé après la section Jouer. ajusterDuel et --hors-duel retirés. Essayé sur la base locale : en 360 × 603, seconde miniature finie à 491 px, lien à 538 px ; en 1280 × 800, miniatures de 572 px, tout le duel et le bandeau dans l'écran ; rien ne déborde, console sans erreur.


## Décisions (4)

- 📌 2026-12-12 — Trois pistes maquettées dans maquettes/racing-club/duel-mobile.html (A Épuré, B Bord à bord, C Au pouce) ; Guillaume retient A · Épuré. En haut seulement le logo et S'abonner (disque Dartois Studio et sous-titre retirés de l'en-tête) ; une question courte « Laquelle est la meilleure ? » avec « 1/18 » à droite ; un fil de progression en 18 segments à la place des points ; les deux miniatures en cartes arrondies de 328 px ; « Impossible de choisir » en simple lien sous le duel ; le bandeau « Dernier épisode » sous le duel ; pseudo et « Arrêter là » hors de l'écran du duel. La retouche de largeur de DS-013 (ajusterDuel, --hors-duel) est à retirer.
- 📌 2026-12-12 — Après comparaison sur une maquette (vraie page, avant/après en 1280 × 800), Guillaume retient l'épuré aussi sur ordinateur : miniatures côte à côte, sans VS ni titres. Il demande aussi d'alléger les textes sous le duel (trop de styles, mauvaise hiérarchie) : dernier vote en une ligne de texte sans pastilles ni libellé, rappel du clavier retiré, pseudo et « Arrêter là » sur une seule ligne discrète.
- 📌 2026-12-12 — Le titre « Laquelle est la meilleure ? » reprend sa typographie d'avant DS-014 (Bowlby One, en capitales, « la meilleure » en doré), en plus petit : l'épuré en texte courant lui faisait perdre son caractère.
- 📌 2026-12-12 — « Impossible de choisir » quitte le simple lien gris, trop caché pour ce qui reste un choix : bouton contour (pilule à bord fin, texte crème, bord doré au survol), centré sous le duel.
