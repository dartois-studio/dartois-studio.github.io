# L-racing-club-site · Racing Club — un seul site : rétro, duels, classement

_dartois-studio — page de lot dérivée de `suivi.json` le 13/12/2026 18:33. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Planifié · Difficile · branche `lot/racing-club-site` · 3 ticket(s) ouvert(s) · 0 % fait (0/6 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-13)

- **Arrêt** — Lot cadré avec Guillaume le 13/12/2026, aucun code : 4 décisions (une adresse racing-club-podcast/ à trois onglets, duels simplifiés, votes en ligne remis à zéro sans copie, lot après la rétro) et tickets DS-016, DS-017, DS-018 au suivi. Branche lot/racing-club-site partie de lot/racing-club-retro-2026 (32c5519), commits 9fb9be1 et b0e3a82, rien d'envoyé.
- **Reste** — 1. Attendre la rétro en ligne (L-racing-club-retro-2026, DS-015). Premier geste ensuite : rapatrier (merge) lot/racing-club-retro-2026 dans lot/racing-club-site, régénérer les dérivés du suivi. 2. DS-016 (une page, trois onglets). 3. DS-017, en faisant d'abord trancher à Guillaume la règle de rang du classement simplifié. 4. DS-018 : redemander le feu vert de Guillaume juste avant l'effacement en ligne.

## But

Regrouper en une seule page, à l'adresse actuelle dartois.studio/racing-club-podcast/, la rétrospective 2026, des duels simplifiés et le classement, reliés par le menu « Rétro · Duels · Classement » de l'en-tête. Mêmes objectifs que la rétro : faire regarder les dernières émissions et s'abonner à YouTube, puis suivre X et Instagram ; pour Dartois Studio, mettre en avant les plus belles affiches. Le lot se clôt quand le site regroupé est en ligne, sur une base de votes remise à zéro.

## Tickets ouverts (3)

- DS-016 · P2 · À faire · L-racing-club-site — Un seul site : la rétro à l'accueil de racing-club-podcast/, onglets Rétro · Duels · Classement

  Une seule page à l'adresse actuelle racing-club-podcast/, à trois onglets « Rétro · Duels · Classement » dans l'en-tête (décision du lot, 13/12/2026).
  - La rétro (maquettes/racing-club/retro-2026/, telle que mise en ligne par DS-015) devient l'accueil de racing-club-podcast/.
  - Chaque onglet s'ouvre sur place, sans recharger la page ; l'onglet ouvert a sa propre adresse (#duels, #classement) pour qu'un lien partagé ou le bouton Retour mène au bon endroit. L'ancien lien racing-club-podcast/#classement ouvre l'onglet Classement.
  - Le menu de l'en-tête, en contour jaune, garde « S'abonner » comme bouton principal ; « Rétro » et le logo ramènent au début de la rétro.
  - L'écran Duels de la fin de la rétro (« Jouer aux duels », « Voir tout le classement ») ouvre les onglets au lieu de changer de page.
  - À vérifier : téléphone 360/375 et PC 1024 ; les onglets ne cassent ni le glisser de la rétro sur téléphone, ni sa frise à la molette sur PC.
  Modèle recommandé : Opus 5.5 (assemblage de deux pages).

- DS-017 · P2 · À faire · L-racing-club-site — Duels simplifiés : sans pseudo, sans journée de 18, sans podium ni prix, classement réduit

  Duels simplifiés, onglets Duels et Classement (décision du lot, 13/12/2026, recommandation de Claude validée par Guillaume) :
  1. Plus de pseudo : on vote dès le premier clic. Le navigateur garde un identifiant en silence (localStorage) ; le programme des votes (worker/src/index.js, POST /api/duel) n'exige plus de pseudo ; le back-office (worker/src/admin.*) cesse d'en montrer.
  2. Plus de journée de 18 duels ni de bilan : les duels s'enchaînent sans fin, un petit compteur « N duels joués », chaque clic compte tout de suite. Gardés : gauche/droite au sort, jamais deux fois le même duel pour une personne, les nouvelles affiches jouent d'abord.
  3. Plus de « Ton podium, et tes prix », d'image à partager (story, post Instagram, post X) ni de « Racing Awards du public » : retirer l'écran, la section, POST /api/prix et ce que /api/etat en renvoie.
  4. Plus d'exploit +1 ni de tableau J/V/N/D/% : le classement montre le rang, l'affiche et ses victoires, « En direct ».
  Le bouton « Impossible de choisir » reste (match nul).
  Point à trancher avec Guillaume en début de ticket : la règle de rang. Aujourd'hui ce sont les points (victoire 3, nul 1), puis le % de victoires ; si seul le nombre de victoires s'affiche, une affiche peut sembler mal placée. Proposer une règle qui se lit d'un coup d'œil.
  Garder à jour les vérifications de worker/ (npm run essai, npm run admin:essai) ; essais seulement en local, jamais de vote dans la base en ligne (CLAUDE.md du dépôt).
  Modèle recommandé : Opus 5.5 (page et programme des votes).

- DS-018 · P2 · À faire · L-racing-club-site — Remise à zéro des votes en ligne à la mise en ligne du site regroupé

  Remise à zéro des votes en ligne le jour de la mise en ligne du site regroupé (décision de Guillaume du 13/12/2026 : « Non, on efface tout », sans copie).
  - Vider dans la base en ligne (D1) les duels, le classement (scores), les votants, les podiums et prix (choix, palmarès, envois_prix). Les affiches (miniatures, images) restent.
  - Préparer l'opération en local (une migration ou une commande npm dans worker/), l'essayer sur la base locale, puis la faire passer en ligne en même temps que la page, pas avant : la page des duels actuelle continue de tourner jusque-là.
  - Effacement définitif d'une base en ligne : redemander le feu vert de Guillaume juste avant de le lancer, en disant ce qui sera effacé et que rien ne se récupère.
  - Conséquence à rappeler : les égalités de cœurs de la rétro se départagent ensuite par les points des nouveaux duels.
  Modèle recommandé : Sonnet 5.5 (opération courte, bien bornée).


## Décisions (4)

- 📌 2026-12-13 — Organisation tranchée par Guillaume : une seule adresse, l'actuelle dartois.studio/racing-club-podcast/ (les liens déjà partagés sur X et Instagram continuent de marcher), en une seule page à trois onglets « Rétro · Duels · Classement » dans l'en-tête. Chaque onglet s'ouvre sur place, sans recharger la page ; la rétro est l'accueil. Écartées : tout à la suite dans la rétro (duels et classement en derniers écrans) et deux pages reliées par un même menu.
- 📌 2026-12-13 — Duels « plus simples », sur la recommandation de Claude validée par Guillaume (« Oui, les quatre ») : 1. plus de pseudo, on vote dès le premier clic et le navigateur reconnaît la personne en silence ; 2. plus de journée de 18 duels ni de bilan, les duels s'enchaînent sans fin avec un petit compteur « N duels joués », chaque clic compte, on s'arrête quand on veut ; 3. plus de « Ton podium, et tes prix », d'image à partager ni de « Racing Awards du public » (les cœurs de la rétro font ce travail ; 2 podiums seulement faits en ligne) ; 4. plus d'exploit +1 ni de tableau J/V/N/D/% : le classement montre le rang, l'affiche et ses victoires. Le bouton « Impossible de choisir » reste.
- 📌 2026-12-13 — Votes déjà en ligne, tranché par Guillaume : tout est remis à zéro le jour de la mise en ligne du site regroupé (duels, classement, votants, podiums, prix), sans copie gardée (une copie cachée lui a été proposée, il a répondu « Non, on efface tout »). Conséquence : les égalités de cœurs de la rétro se départagent alors par les points des nouveaux duels.
- 📌 2026-12-13 — Ordre, décidé par Claude à la demande de Guillaume (« décide pour moi ») : ce lot passe après la mise en ligne de la rétro (lot L-racing-club-retro-2026, DS-015), liée à la fin de l'année, qui ne doit pas attendre. La branche lot/racing-club-site part de lot/racing-club-retro-2026 (32c5519) pour que la numérotation des tickets suive DS-015 ; elle reprendra la rétro mise en ligne avant de coder. D'ici là, la page des duels en ligne ne change pas.
