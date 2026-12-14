# L-racing-club-manege · Racing Club — toutes ses affiches sur « Ton vote est compté »

_dartois-studio — page de lot dérivée de `suivi.json` le 14/12/2026 12:25. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · Moyen · branche `lot/racing-club-manege` · 1 ticket(s) ouvert(s) · 0 % fait (0/2 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-14)

- **Arrêt** — DS-021 : maquette maquettes/racing-club/elue/index.html faite (pile de stickers ≤ 20 ♥, bandes au-delà ; vrac, deux rangées, éventail ; bords ; stickers déplaçables). Guillaume a choisi Auto + vrac sans bord. Vérifiée PC et téléphone en mise en page ; animations non vues tourner (navigateur intégré en arrière-plan).
- **Reste** — 1. Maquette : ajouter un bouton « Ranger » avec une idée fun (ex. les stickers se rangent en album, puis se rejettent en vrac), mettre vrac et sans bord par défaut, montrer http://localhost:8080/maquettes/racing-club/elue/. 2. Après son accord, coder Auto + vrac sans bord sur #elue (racing-club/index.html), stickers gardés dans leur zone ; sur téléphone, glisser un sticker ne change pas d'écran (touch-action sur les stickers), à essayer sur son téléphone.

## But

Rendre plus fun l'écran de fin de la rétro pendant le vote (#elue) : toutes les affiches likées visibles (au moins 10-15), sans carte dans l'écran, dans le style du site. Le lot se clôt quand ce site est en ligne.

## Tickets ouverts (1)

- DS-021 · P2 · En cours · L-racing-club-manege — Racing Club : montrer toutes ses affiches likées sur « Ton vote est compté » (#elue)

  Sur l'écran de fin de la rétro pendant le vote (#elue), la carte « Ton vote est compté » ne montre que trois vignettes et un « +N ». Montrer toutes les affiches likées (au moins jusqu'à 10-15), sans carte dans l'écran (le texte sur le fond, comme la colonne de gauche), dans le style du reste du site. Pistes proposées le 14/12/2026 : 1 bandes de ses affiches qui défilent (comme l'ouverture), 2 pile de stickers en éventail (recommandée jusqu'à ~20, bandes au-delà), 3 album de vignettes à 47 cases, 4 tifo en mosaïque plein fond. D'abord des maquettes jetables dans maquettes/racing-club/, puis le site.
  Modèle recommandé : Sonnet 5.5 (maquettes), Opus 5.5 pour le site.


## Décisions (4)

- 📌 2026-12-14 — Remarque de Guillaume du 14/12/2026 sur #elue : « cette page manque de fun, ne pas voir toutes les images est dommage », avec en référence le carrousel circulaire de reactbits.dev. Retenu : un manège 3D en CSS (sans bibliothèque) dans la carte « Ton vote est compté » ; une couronne jusqu'à 16 affiches, deux jusqu'à 32, trois au-delà, en sens contraires ; affiches de dos en cartes sombres marquées ♥ ; sur PC on le fait tourner à la souris, sur téléphone il tourne seul (le glissé y change d'écran) ; un clic ouvre l'affiche en grand.
- 📌 2026-12-14 — Manège 3D codé puis rejeté par Guillaume le 14/12/2026 : « ça ne va pas avec le reste du site », et « pas de cadre dans le cadre ». On ne refait ni couronne 3D ni carte encadrée dans l'écran ; le code est retiré (jamais rangé). Les pistes se maquettent avant tout code, en maquettes jetables très rapides.
- 📌 2026-12-14 — Choix de Guillaume sur la maquette maquettes/racing-club/elue/ : « Auto », la pile de stickers jusqu'à 20 ♥ et les bandes qui défilent au-delà ; la pile en vrac (jetée au hasard, calée sur le bord gauche du texte), sans bord, stickers déplaçables à la main. Écartés : l'éventail et les deux rangées, et les bords crème épais (« je ne suis pas vraiment sûr »). Demandé en plus : un bouton « Ranger » avec une idée fun.
- 📌 2026-12-14 — Bouton « Ranger » : l'album Panini, accepté par Guillaume (« Oui, coder le site »). Les stickers volent un par un dans une grille, dans l'ordre de la saison, avec leur numéro sur 47, et le compteur devient « Album n/47 » ; « En vrac ! » les ramasse en paquet puis les rejette au hasard. Sur le site, un toucher ou un clic sur un sticker ouvre l'affiche en grand (dans la maquette, il le passait seulement sur le dessus) ; glisser le déplace, sans sortir de la pile ni changer d'écran. Sur les téléphones peu hauts (375 × 667), le texte de l'écran se resserre pour laisser 83 px à la pile.
