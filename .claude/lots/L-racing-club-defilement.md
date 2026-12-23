# L-racing-club-defilement · Racing Club — la rétro en défilement continu

_dartois-studio — page de lot dérivée de `suivi.json` le 23/12/2026 10:42. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · Difficile · branche `lot/racing-club-defilement` · 5 ticket(s) ouvert(s) · 0 % fait (0/14 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-22)

- **Arrêt** — Lot ouvert, rien de codé sur le site. La maquette maquettes/racing-club/defilement.html est prête, pas encore commitée : elle part avec la première branche du lot.
- **Reste** — Commencer par DS-026 (le socle). À confirmer avec Guillaume : l'essai sur téléphone par le Wi-Fi, sur les programmes de l'ordinateur, plutôt qu'en ligne ; cela garde une seule PR et n'écrit aucun vote réel.

## But

Remplacer les écrans qui se ressemblent par une seule descente dans l'année, où le défilement pilote les animations et où chaque mois a sa propre mise en scène, avec toutes les fonctions du site actuel (♥, zoom, vidéos, « Ton vote », révélation). Le lot se clôt quand la nouvelle version, validée par Guillaume sur son téléphone, remplace le site en ligne sans perdre un ♥.

## Tickets ouverts (5)

- DS-026 · P2 · En cours · L-racing-club-defilement · Difficile (conseillé : Opus 5.5) — Racing Club défilement : le socle sur les vraies données

  Construire la nouvelle version dans une page à part, à côté de racing-club/index.html qui ne change pas, à partir de maquettes/racing-club/defilement.html (retour de Guillaume le 22/12/2026 : « on s'approche de ce que je recherche »). Une mise en scène par mois, le défilement pilote tout. Reprendre les données de la rétro, les adresses (#2026, #janvier… #decembre, #elue, #merci, #la-suite), l'en-tête (S'abonner) et la liste des mois. Servir GSAP et Lenis depuis le dépôt plutôt que jsDelivr. Garder la version sans mouvement (animations réduites). Fait le 22/12/2026, à essayer par Guillaume : racing-club/defilement.html, données dans racing-club/2026/donnees.js, bibliothèques dans racing-club/lib/ ; une adresse par écran, tenue à l'ouverture et à la rotation. Corrigé par rapport à la maquette : la carte de mars qui devenait noire et tombait hors de l'écran, la seconde rangée d'août coupée, les affiches sur le titre des écrans peu hauts. L'élue et la suite sont provisoires (DS-028). Fluidité non mesurée (DS-029).

- DS-027 · P2 · En cours · L-racing-club-defilement · Difficile (conseillé : Opus 5.5) — Racing Club défilement : ♥, zoom et liens YouTube sur les affiches en mouvement

  Donner et retirer un ♥ (bouton et double appui), compteur de ♥ toujours visible, zoom sur l'affiche, lien vers l'épisode. À trancher à l'essai : où placer le ♥ sur une affiche qui bouge, et quand il devient actif (pile de janvier, cartes de mars, bandes d'octobre). Mêmes clés de navigateur que le site actuel (racing-club-retro-coeurs, racing-club-retro-votant), pour retrouver les ♥ déjà donnés.

- DS-028 · P2 · En cours · L-racing-club-defilement · Difficile (conseillé : Opus 5.5) — Racing Club défilement : « Ton vote », l'élue, Merci et la suite

  Porter les écrans de fin dans le défilement : « Ton vote » et sa table d'affiches, l'affiche de l'année avant et après la révélation (Top 10, couronnes, ex aequo), Merci, la suite avec les dernières vidéos. Vérifier la révélation et le retour au vote avec le back-office local.

- DS-029 · P2 · En cours · L-racing-club-defilement · Difficile (conseillé : Opus 5.5) — Racing Club défilement : essai sur téléphone et réglage des mouvements, mois par mois

  Faire essayer Guillaume sur son téléphone, puis régler vitesse, lisibilité et fluidité de chaque mois. Surveiller le poids des images et la fluidité sur un téléphone ordinaire. Vérifier aussi la rotation, le retour en arrière et l'ouverture directe d'un mois par son adresse.

- DS-030 · P2 · En cours · L-racing-club-defilement · Moyen (conseillé : Sonnet 5.5) — Racing Club défilement : remplacer le site en ligne

  Seulement après la validation de Guillaume : la nouvelle version prend la place de racing-club/index.html. Les ♥ déjà donnés et les votants sont conservés, les anciennes adresses mènent toujours au bon endroit. Retirer la page d'essai et mettre à jour CLAUDE.md.


## Décisions (8)

- 📌 2026-12-22 — Découpage validé par Guillaume : nouvelle version construite à part, essai sur téléphone, puis remplacement du site. Le site en ligne et ses votes ne bougent pas avant la validation.
- 📌 2026-12-22 — La monotonie venait de la même mise en page chaque mois, pas du passage de l'un à l'autre. Refusés par Guillaume : les transitions entre diapos (rideau, nom en fenêtre), qui cassent la fluidité ; le circuit, hors sujet (un club de foot, pas de voitures) ; la vitesse, illisible.
- 📌 2026-12-22 — L'Ép. 43 et le Top 5 passent hors du lot (DS-025) : ils vont sur le site actuel tout de suite, avec leur propre PR.
- 📌 2026-12-22 — Les données de la rétro sont copiées dans racing-club/2026/donnees.js pour la nouvelle page, le site en ligne gardant les siennes jusqu'à DS-030. Une émission ajoutée au site entre-temps (Ép. 43, Top 5 : DS-025) s'ajoute donc aussi dans ce fichier.
- 📌 2026-12-22 — Le ♥ est un rond dans le coin de l'affiche et voyage avec elle. Dans les mois où les affiches se rangent ou s'ouvrent (janvier, août, septembre, novembre), il n'apparaît qu'une fois l'affiche en place ; ailleurs il est actif dès qu'on la voit. Une touche ouvre l'affiche en grand, deux donnent un ♥, la légende mène à l'émission. À confirmer par Guillaume au téléphone (DS-029).
- 📌 2026-12-22 — Une fois le vote révélé, l'élue se découvre en descendant : le Top 10 de la dernière à la deuxième, puis l'affiche de l'année en grand (le site actuel montre la première d'abord sur téléphone). À égalité en tête, les gagnantes ont la même taille, au lieu d'une seule en grand. Sur « Ton vote », un geste vertical sur un sticker fait défiler la page, un geste de côté l'emporte. À confirmer par Guillaume au téléphone (DS-029).
- 📌 2026-12-22 — Téléphone (retour de Guillaume après essai) : on ne reprend pas le défilement de l'ordinateur. Un geste = un écran, l'animation de révélation se joue seule en arrivant, et dure autant pour chaque mois. Chaque mois tient sur un écran, sauf mai (la phrase, puis les affiches). Une animation vue ne se rejoue pas en remontant. L'ordinateur garde l'animation au fil du défilement. Validé par Guillaume sur son téléphone, mai en deux gestes compris.
- 📌 2026-12-23 — Guillaume a validé l'essai sur téléphone : la nouvelle version prend la place de racing-club/index.html, la page d'essai est retirée. Vérifié sur la base d'essai : les ♥ donnés sur l'ancienne page et leur votant se retrouvent dans la nouvelle, et les anciennes adresses mènent à l'ouverture.
