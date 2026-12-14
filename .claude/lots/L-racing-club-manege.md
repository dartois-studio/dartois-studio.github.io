# L-racing-club-manege · Racing Club — toutes ses affiches sur « Ton vote est compté »

_dartois-studio — page de lot dérivée de `suivi.json` le 14/12/2026 13:10. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · Moyen · branche `lot/racing-club-manege` · 1 ticket(s) ouvert(s) · 0 % fait (0/2 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-14)

- **Arrêt** — DS-021 « la table » rangée (53335d2), pas envoyée : sur #elue (racing-club/index.html), les stickers se glissent sur tout l'écran, sous les boutons, depuis une zone de départ (PC : bas de l'écran ; téléphone : entre l'étiquette et les boutons). Vérifiée au navigateur intégré, PC 1907/1024 et téléphone 375×812/667. Les deux remarques de Guillaume qui ont suivi ne sont pas codées.
- **Reste** — 1. Demander à Guillaume où poser le compteur et « Ranger » (« mal placés » : sous le profil sur PC, en haut à droite de la zone sur téléphone), puis coder avec le nouveau « Ranger » qui remet le vrac de départ (décision du 14/12, l'album est retiré). 2. Réessai par Guillaume : http://localhost:8080/racing-club/?api=http://127.0.0.1:8787#elue (serveurs 8080 et 8787). 3. Sur son accord : push puis PR du lot. 4. Après merge et mise en ligne : essai sur téléphone, puis clôture (codedWith, model, difficulty sur DS-021).

## But

Rendre plus fun l'écran de fin de la rétro pendant le vote (#elue) : toutes les affiches likées visibles (au moins 10-15), sans carte dans l'écran, dans le style du site. Le lot se clôt quand ce site est en ligne.

## Tickets ouverts (1)

- DS-021 · P2 · En cours · L-racing-club-manege — Racing Club : montrer toutes ses affiches likées sur « Ton vote est compté » (#elue)

  Sur l'écran de fin de la rétro pendant le vote (#elue), la carte « Ton vote est compté » ne montre que trois vignettes et un « +N ». Montrer toutes les affiches likées (au moins jusqu'à 10-15), sans carte dans l'écran (le texte sur le fond, comme la colonne de gauche), dans le style du reste du site. Pistes proposées le 14/12/2026 : 1 bandes de ses affiches qui défilent (comme l'ouverture), 2 pile de stickers en éventail (recommandée jusqu'à ~20, bandes au-delà), 3 album de vignettes à 47 cases, 4 tifo en mosaïque plein fond. D'abord des maquettes jetables dans maquettes/racing-club/, puis le site.
  Modèle recommandé : Sonnet 5.5 (maquettes), Opus 5.5 pour le site.


## Décisions (7)

- 📌 2026-12-14 — Remarque de Guillaume du 14/12/2026 sur #elue : « cette page manque de fun, ne pas voir toutes les images est dommage », avec en référence le carrousel circulaire de reactbits.dev. Retenu : un manège 3D en CSS (sans bibliothèque) dans la carte « Ton vote est compté » ; une couronne jusqu'à 16 affiches, deux jusqu'à 32, trois au-delà, en sens contraires ; affiches de dos en cartes sombres marquées ♥ ; sur PC on le fait tourner à la souris, sur téléphone il tourne seul (le glissé y change d'écran) ; un clic ouvre l'affiche en grand.
- 📌 2026-12-14 — Manège 3D codé puis rejeté par Guillaume le 14/12/2026 : « ça ne va pas avec le reste du site », et « pas de cadre dans le cadre ». On ne refait ni couronne 3D ni carte encadrée dans l'écran ; le code est retiré (jamais rangé). Les pistes se maquettent avant tout code, en maquettes jetables très rapides.
- 📌 2026-12-14 — Choix de Guillaume sur la maquette maquettes/racing-club/elue/ : « Auto », la pile de stickers jusqu'à 20 ♥ et les bandes qui défilent au-delà ; la pile en vrac (jetée au hasard, calée sur le bord gauche du texte), sans bord, stickers déplaçables à la main. Écartés : l'éventail et les deux rangées, et les bords crème épais (« je ne suis pas vraiment sûr »). Demandé en plus : un bouton « Ranger » avec une idée fun.
- 📌 2026-12-14 — Bouton « Ranger » : l'album Panini, accepté par Guillaume (« Oui, coder le site »). Les stickers volent un par un dans une grille, dans l'ordre de la saison, avec leur numéro sur 47, et le compteur devient « Album n/47 » ; « En vrac ! » les ramasse en paquet puis les rejette au hasard. Sur le site, un toucher ou un clic sur un sticker ouvre l'affiche en grand (dans la maquette, il le passait seulement sur le dessus) ; glisser le déplace, sans sortir de la pile ni changer d'écran. Sur les téléphones peu hauts (375 × 667), le texte de l'écran se resserre pour laisser 83 px à la pile.
- 📌 2026-12-14 — Ouvrir un sticker en grand : un toucher le ramène seulement devant, et le sticker de devant porte le rond jaune ⤢ du site, qui ouvre l'affiche en grand ; rangés en album, un toucher ouvre directement (choix de Guillaume : « 2 »). Remarque d'origine : « un seul clic fait passer le sticker devant et en même temps ouvre en zoom ». Écartés : le double-clic (il donne un ♥ sur les mois, et ne se devine pas au doigt), agrandir le sticker sur place par poignée ou molette (la molette défile, la poignée est trop petite au doigt). L'affiche en grand feuillette ses affiches en boucle (‹ ›, clavier, glissé).
- 📌 2026-12-14 — « La table », acceptée par Guillaume (« Oui, coder ») après sa capture à 1907 × 977 où la pile débordait sur les boutons, et sa remarque « on ne peut plus emmener les stickers sur toute la page, c'était fun » : les stickers vivent sur tout l'écran (sous l'en-tête), au-dessus du titre et des phrases, toujours sous les boutons, le compteur et « Ranger ». Ils partent d'une zone : PC, le bas de l'écran sur toute la largeur sous le texte remonté en haut (comme les bandes) ; téléphone, la place entre l'étiquette et les boutons. « Ranger » rappelle tous les stickers où qu'ils soient. Le compteur et « Ranger » passent dans le texte sur PC ; sur téléphone ils se posent en haut à droite de la zone (une ligne de plus la faisait disparaître à 375 × 667). Remplace « sans sortir de la pile ». Écarté : garder la colonne de droite en autorisant seulement d'en sortir.
- 📌 2026-12-14 — Remarque de Guillaume après « la table » : « plutôt que ranger en ligne, ranger doit juste remettre le vrac comme il l'était ». L'album Panini (grille numérotée, « Album n/47 », « En vrac ! ») est abandonné : « Ranger » ramène les stickers déplacés à leur place de départ dans le vrac (le même tirage). Remplace la décision du bouton « Ranger » en album. Il trouve aussi le bouton et le compteur « mal placés » : où les poser reste à lui demander.
