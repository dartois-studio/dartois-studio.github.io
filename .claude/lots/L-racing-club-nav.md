# L-racing-club-nav · Racing Club — maquettes d'une navigation plus attrayante

_dartois-studio — page de lot dérivée de `suivi.json` le 15/12/2026 17:24. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · Moyen · 1 ticket(s) ouvert(s) · 0 % fait (0/2 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-15)

- **Arrêt** — DS-022 en cours, rangé sur lot/racing-club-nav (commit 0130c13) : maquettes/racing-club/passages/ a sa 7e piste « Cartes rangées » (?p=rangees : la carte lancée se range sur le paquet des vues à gauche ou des à-venir à droite), essayée PC et téléphone simulé ; intercalaires de mois corrigés dans les deux pistes de cartes. Avis de Guillaume pas encore donné.
- **Reste** — (1) Faire essayer Cartes rangées à Guillaume (http://localhost:8080/maquettes/racing-club/passages/?p=rangees) ; (2) roue avec des affiches nettement plus grandes ; (3) roue, variante qui regroupe les affiches par mois ; retirer tableau et découpes. Servir le dépôt sur http://localhost:8080, essayer PC et téléphone, donner le lien.

## But

Casser la redondance de la navigation de la rétro (racing-club/) avec une navigation plus attrayante, dans l'esprit des sites primés Awwwards, sans détourner des affiches. Ce lot produit des maquettes à comparer ; le lot se clôt quand Guillaume a choisi (le portage sur le vrai site sera un autre lot).

## Tickets ouverts (1)

- DS-022 · P2 · À faire · L-racing-club-nav — Maquettes d'une navigation plus attrayante pour la rétro Racing Club

  Plusieurs maquettes jetables (maquettes/racing-club/nav/) d'une navigation plus attrayante, style Awwwards, qui remplacent la redondance actuelle (frise, flèches, rail, barre de progression) par peu de gestes, sans quitter les affiches. Aucune modification de racing-club/ à ce stade.


## Décisions (4)

- 📌 2026-12-15 — Demande de Guillaume du 15/12/2026 : navigation plus attrayante et moins redondante, style Awwwards, sans trop en mettre ni perturber le visiteur, en restant centré sur les affiches. Références : era-residence.com, santionispirits.com, quang.studio, lamalama.com, sondaven.com/en, mindmarket.com, landonorris.com. Lecture de leur code (pas de rendu visuel) : menu plein écran avec vignettes (Lando Norris, ERA, Sondaven), compteur de position « 03/14 », apparitions au scroll, visuel qui change au survol, indice « Drag » affiché une fois. Santioni illisible sans navigateur.
- 📌 2026-12-15 — Redondance relevée dans racing-club/index.html : frise de mois (.frise), flèches (#prev, #next), barre de progression (#prog), rail (#rail), logo et « S'abonner » : cinq façons d'aller plus loin, visibles ensemble. Piste de départ : un bouton Menu plein écran à vignettes d'affiches, un compteur discret, un seul effet sur les affiches. Exclus : préloader, curseur personnalisé, scroll épinglé.
- 📌 2026-12-15 — Guillaume veut PLUSIEURS maquettes à comparer, pas une seule, faites dans une séance neuve sous Opus 5.5. Elles vont dans maquettes/racing-club/, jamais dans racing-club/ (rétro en ligne et validée sur téléphone), comme les maquettes jetables du lot précédent.
- 📌 2026-12-15 — Les menus seuls (maquettes/racing-club/nav/, A à D) ne suffisent pas : « encore très linéaire ». Ce qui compte, c'est le passage d'une affiche à l'autre (maquettes/racing-club/passages/). Écartés par Guillaume : le tableau d'affichage et les découpes. Préférés : les cartes et la roue (affiches trop petites) ; le mur et le tunnel n'ont pas été commentés.
