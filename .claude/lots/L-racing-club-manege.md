# L-racing-club-manege · Racing Club — toutes ses affiches sur « Ton vote est compté »

_dartois-studio — page de lot dérivée de `suivi.json` le 14/12/2026 11:55. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · Moyen · branche `lot/racing-club-manege` · 1 ticket(s) ouvert(s) · 0 % fait (0/2 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-14)

- **Arrêt** — DS-021 : le manège 3D (racing-club/index.html) a été codé puis rejeté par Guillaume ; code retiré, jamais rangé. Quatre pistes proposées (DS-021, desc) ; Guillaume a demandé : « fais tes recommandations en maquette ». Aucune maquette faite.
- **Reste** — 1. Maquettes jetables très rapides dans maquettes/racing-club/ : piste 2 (pile de stickers en éventail, de 1 à ~20 affiches) et son repli piste 1 (bandes qui défilent, au-delà de 20), texte posé sur le fond sans carte ; les montrer à Guillaume par lien sur un serveur d'essai. 2. Après son choix, coder sur #elue.
- **Tenté sans succès** — Manège 3D en couronnes dans la carte (rejeté : hors style du site, cadre dans le cadre).

## But

Rendre plus fun l'écran de fin de la rétro pendant le vote (#elue) : toutes les affiches likées visibles (au moins 10-15), sans carte dans l'écran, dans le style du site. Le lot se clôt quand ce site est en ligne.

## Tickets ouverts (1)

- DS-021 · P2 · En cours · L-racing-club-manege — Racing Club : montrer toutes ses affiches likées sur « Ton vote est compté » (#elue)

  Sur l'écran de fin de la rétro pendant le vote (#elue), la carte « Ton vote est compté » ne montre que trois vignettes et un « +N ». Montrer toutes les affiches likées (au moins jusqu'à 10-15), sans carte dans l'écran (le texte sur le fond, comme la colonne de gauche), dans le style du reste du site. Pistes proposées le 14/12/2026 : 1 bandes de ses affiches qui défilent (comme l'ouverture), 2 pile de stickers en éventail (recommandée jusqu'à ~20, bandes au-delà), 3 album de vignettes à 47 cases, 4 tifo en mosaïque plein fond. D'abord des maquettes jetables dans maquettes/racing-club/, puis le site.
  Modèle recommandé : Sonnet 5.5 (maquettes), Opus 5.5 pour le site.


## Décisions (2)

- 📌 2026-12-14 — Remarque de Guillaume du 14/12/2026 sur #elue : « cette page manque de fun, ne pas voir toutes les images est dommage », avec en référence le carrousel circulaire de reactbits.dev. Retenu : un manège 3D en CSS (sans bibliothèque) dans la carte « Ton vote est compté » ; une couronne jusqu'à 16 affiches, deux jusqu'à 32, trois au-delà, en sens contraires ; affiches de dos en cartes sombres marquées ♥ ; sur PC on le fait tourner à la souris, sur téléphone il tourne seul (le glissé y change d'écran) ; un clic ouvre l'affiche en grand.
- 📌 2026-12-14 — Manège 3D codé puis rejeté par Guillaume le 14/12/2026 : « ça ne va pas avec le reste du site », et « pas de cadre dans le cadre ». On ne refait ni couronne 3D ni carte encadrée dans l'écran ; le code est retiré (jamais rangé). Les pistes se maquettent avant tout code, en maquettes jetables très rapides.
