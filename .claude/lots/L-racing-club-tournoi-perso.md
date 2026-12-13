# L-racing-club-tournoi-perso · Racing Club — le tournoi perso

_dartois-studio — page de lot dérivée de `suivi.json` le 14/12/2026 00:44. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Planifié · Difficile · branche `lot/racing-club-tournoi-perso` · 1 ticket(s) ouvert(s) · 0 % fait (0/2 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-13)

- **Arrêt** — Lot créé le 14/12/2026 (DS-018) sur la branche lot/racing-club-tournoi-perso, rangé en local, pas envoyé sur GitHub. Écrit et vérifié : la maquette maquettes/racing-club/tournoi-perso/index.html (v2 : ronde de duels sans élimination, finale classée à la main, ticket, classement fictif), logique testée sur 3 à 20 ♥ (200 parcours simulés par taille), écrans vus sur PC et à 375 px, pas essayée sur un vrai téléphone. Rien du site (racing-club/index.html) ni du programme des votes (worker/) n'est touché. Guillaume a une autre idée de vote à tester en maquette, dans une séance à part.
- **Reste** — 1) Guillaume essaie la maquette (la servir en HTTP local, adresse .../maquettes/racing-club/tournoi-perso/index.html) puis valide ou ajuste ; si son autre maquette est prête, comparer les deux avant de construire. 2) Trancher les points « À TRANCHER » du lot (prix et date de révélation, sort des duels A-contre-B, listes de 47 et 36 affiches, un seul votant, formule du classement, anti-triche). 3) Construire DS-018 : d'abord worker/ (votant unique, enregistrement du podium, classement), puis racing-club/index.html. Premier geste : relire les décisions du lot, puis faire trancher les points ouverts.

## But

Remplacer les duels A-contre-B et le podium/prix par UNE élection claire de l'affiche de l'année : l'auditeur met des ♥ sur la rétro, ses ♥ se rencontrent en duels (chaque affiche joue 2 duels, personne n'est éliminé), il classe lui-même ses 3 à 6 meilleures en finale (1er, 2e, 3e), puis reçoit un ticket pour un tirage au sort. Le lot se clôt quand ce parcours est en ligne sur dartois.studio/racing-club/ et que le classement public se calcule à partir des podiums.

## Tickets ouverts (1)

- DS-018 · P2 · À faire · L-racing-club-tournoi-perso — Racing Club : le tournoi perso (♥ → duels sur ses ♥ → finale classée → ticket de tirage au sort)

  Construire, sur le site regroupé racing-club/, le parcours validé en maquette (maquettes/racing-club/tournoi-perso/, v2 du 14/12/2026) : ♥ sur la rétro, puis « Mon tournoi » (ronde de duels sur ses propres ♥, chaque affiche joue 2 duels, aucune élimination, « Ça suffit » à mi-parcours), finale de 3 à 6 affiches classées à la main (1er, 2e, 3e), podium, ticket de tirage au sort à poster en commentaire, classement secret jusqu'à la révélation.
  Remplace le ticket DS-017 (duels simplifiés), abandonné. Les décisions et les points à trancher sont dans le lot L-racing-club-tournoi-perso.
  Touche la page (racing-club/index.html, onglet Duels remplacé par « Mon tournoi ») ET le programme des votes (worker/ : un seul votant, listes d'affiches alignées, enregistrement du podium, calcul du classement 3-2-1 + ♥).
  Modèle recommandé : Opus 5.5 (changement du programme des votes).


## Décisions (6)

- 📌 2026-12-14 — Remplace L-racing-club-duels-simples (abandonné, rangé à la corbeille du suivi). Cause : les votes de la rétro (♥) et ceux des duels se marchent dessus, l'auditeur ne sait pas lequel compte (audit du 14/12/2026 : deux « meilleures affiches » concurrentes, aucun lien entre les deux, podium jamais agrégé, parcours de duels d'une quarantaine de clics, deux votants distincts pour une même personne).
- 📌 2026-12-14 — Direction retenue : la maquette maquettes/racing-club/tournoi-perso/ (v2). Étapes : 1 Mes ♥ · 2 Mon tournoi (ronde de duels puis finale) · 3 Mon podium · 4 Mon ticket. Menu du site : Rétro · Mon tournoi · Classement (l'onglet Duels disparaît).
- 📌 2026-12-14 — Refusé par Guillaume sur la v1 de la maquette : un tableau à élimination avec plafond de 8 ♥. Le tri pour réduire les participants est contraignant, et une affiche adorée pouvait sortir dès le premier duel. Remplacé par la ronde : tous les ♥ jouent, aucun plafond, chaque affiche fait exactement 2 duels (n duels pour n ♥, 3 ♥ au minimum), on compte les victoires, « Ça suffit : passer à la finale » apparaît à mi-parcours ; les 3 à 6 plus victorieuses se retrouvent en finale et l'auditeur les classe en touchant 1er, 2e, 3e. Mesuré sur 200 parcours simulés par taille : le premier choix de l'auditeur arrive en finale dans 100 % des cas jusqu'à 14 ♥, 94 à 99 % jusqu'à 20 ♥ ; ses deux premiers ensemble, 80 à 100 %.
- 📌 2026-12-14 — Le ticket remplace les 5 prix : un code (RC-0000) que l'auditeur poste en commentaire sous la vidéo de la révélation ; tirage au sort parmi les commentaires. Aucun e-mail ni contact collecté (le programme des votes n'en stocke aucun). Le lot du tirage (sujet de débrief, citation à l'antenne, affiche dédicacée…) reste à définir.
- 📌 2026-12-14 — À TRANCHER avant de construire — 1) le prix réel et la date de révélation ; 2) que devient le classement des duels A-contre-B en direct (supprimé, ou gardé en bonus sans effet sur l'élection) ; 3) les listes d'affiches : les ♥ portent sur 47 affiches (ep01-41 + ldc1-6, codées en dur dans worker/src/retro.js), les duels sur 36 (table miniatures) ; 4) un seul identifiant de votant pour les ♥ et le tournoi (aujourd'hui deux UUID) ; 5) la formule publique : 1er = 3 pts, 2e = 2, 3e = 1, ♥ pour départager (proposée dans la maquette) ; 6) l'anti-triche : un votant est un UUID gratuit, l'en-tête Origin est falsifiable, les duels et podiums n'ont pas de clôture — acceptable pour un lot modeste, à décider ; 7) le nom de l'onglet (« Mon tournoi »).
- 📌 2026-12-14 — À reprendre de l'audit technique, indépendamment de la direction : adresse mal formée (#%E0%A4%A) qui laisse la page noire (decodeURIComponent sans try/catch) ; duels et classement chargés dès l'arrivée sur la rétro (36 images, /api/etat appelé deux fois) ; zones tactiles du menu et de la frise sous 44 px ; titre de page identique à tous les onglets ; « Chargement du championnat… » sans délai maximum ; lien et vignette de /api/videos injectés sans contrôle (https, échappement) ; code dupliqué entre la rétro et la racine fantôme des duels.
