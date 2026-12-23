# L-racing-club-defilement · Racing Club — la rétro en défilement continu

_dartois-studio — page de lot dérivée de `suivi.json` le 23/12/2026 15:34. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Mergé — à déployer · Difficile · branche `lot/racing-club-defilement` · PR #13 (ouverte) · 0 ticket(s) ouvert(s) · 100 % fait (15/15 points)_

Parcours : ~~Modifié~~ → ~~Rangé (commit)~~ → ~~Envoyé (push)~~ → ~~Proposé (PR)~~ → **[ Intégré (merge) ]** → Déployé (déploiement) → Terminé

## Reprise (2026-12-22)

- **Arrêt** — Lot ouvert, rien de codé sur le site. La maquette maquettes/racing-club/defilement.html est prête, pas encore commitée : elle part avec la première branche du lot.
- **Reste** — Commencer par DS-026 (le socle). À confirmer avec Guillaume : l'essai sur téléphone par le Wi-Fi, sur les programmes de l'ordinateur, plutôt qu'en ligne ; cela garde une seule PR et n'écrit aucun vote réel.

## But

Remplacer les écrans qui se ressemblent par une seule descente dans l'année, où le défilement pilote les animations et où chaque mois a sa propre mise en scène, avec toutes les fonctions du site actuel (♥, zoom, vidéos, « Ton vote », révélation). Le lot se clôt quand la nouvelle version, validée par Guillaume sur son téléphone, remplace le site en ligne sans perdre un ♥.

## Tickets ouverts (0)

_Aucun._

## Livrés (6)

- DS-025 · Fait — Racing Club : ajouter l'émission 43 (Reipertswiller, « Sans éclat ! ») et le Top 5
- DS-026 · Fait — Racing Club défilement : le socle sur les vraies données
- DS-027 · Fait — Racing Club défilement : ♥, zoom et liens YouTube sur les affiches en mouvement
- DS-028 · Fait — Racing Club défilement : « Ton vote », l'élue, Merci et la suite
- DS-029 · Fait — Racing Club défilement : essai sur téléphone et réglage des mouvements, mois par mois
- DS-030 · Fait — Racing Club défilement : remplacer le site en ligne

## Décisions (9)

- 📌 2026-12-22 — Découpage validé par Guillaume : nouvelle version construite à part, essai sur téléphone, puis remplacement du site. Le site en ligne et ses votes ne bougent pas avant la validation.
- 📌 2026-12-22 — La monotonie venait de la même mise en page chaque mois, pas du passage de l'un à l'autre. Refusés par Guillaume : les transitions entre diapos (rideau, nom en fenêtre), qui cassent la fluidité ; le circuit, hors sujet (un club de foot, pas de voitures) ; la vitesse, illisible.
- 📌 2026-12-22 — L'Ép. 43 et le Top 5 passent hors du lot (DS-025) : ils vont sur le site actuel tout de suite, avec leur propre PR.
- 📌 2026-12-22 — Les données de la rétro sont copiées dans racing-club/2026/donnees.js pour la nouvelle page, le site en ligne gardant les siennes jusqu'à DS-030. Une émission ajoutée au site entre-temps (Ép. 43, Top 5 : DS-025) s'ajoute donc aussi dans ce fichier.
- 📌 2026-12-22 — Le ♥ est un rond dans le coin de l'affiche et voyage avec elle. Dans les mois où les affiches se rangent ou s'ouvrent (janvier, août, septembre, novembre), il n'apparaît qu'une fois l'affiche en place ; ailleurs il est actif dès qu'on la voit. Une touche ouvre l'affiche en grand, deux donnent un ♥, la légende mène à l'émission. À confirmer par Guillaume au téléphone (DS-029).
- 📌 2026-12-22 — Une fois le vote révélé, l'élue se découvre en descendant : le Top 10 de la dernière à la deuxième, puis l'affiche de l'année en grand (le site actuel montre la première d'abord sur téléphone). À égalité en tête, les gagnantes ont la même taille, au lieu d'une seule en grand. Sur « Ton vote », un geste vertical sur un sticker fait défiler la page, un geste de côté l'emporte. À confirmer par Guillaume au téléphone (DS-029).
- 📌 2026-12-22 — Téléphone (retour de Guillaume après essai) : on ne reprend pas le défilement de l'ordinateur. Un geste = un écran, l'animation de révélation se joue seule en arrivant, et dure autant pour chaque mois. Chaque mois tient sur un écran, sauf mai (la phrase, puis les affiches). Une animation vue ne se rejoue pas en remontant. L'ordinateur garde l'animation au fil du défilement. Validé par Guillaume sur son téléphone, mai en deux gestes compris.
- 📌 2026-12-23 — Guillaume a validé l'essai sur téléphone : la nouvelle version prend la place de racing-club/index.html, la page d'essai est retirée. Vérifié sur la base d'essai : les ♥ donnés sur l'ancienne page et leur votant se retrouvent dans la nouvelle, et les anciennes adresses mènent à l'ouverture.
- 📌 2026-12-23 — L'Ép. 43 et le Top 5 (DS-025) rejoignent la PR 13 avant le merge. Déployer dans cet ordre : programme des votes, back-office, puis le merge (la page).
