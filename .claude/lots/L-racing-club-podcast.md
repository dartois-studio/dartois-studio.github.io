# L-racing-club-podcast · Racing Club Podcast — vrai code

_dartois-studio — page de lot dérivée de `suivi.json` le 11/12/2026 21:37. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · branche `lot/racing-club-podcast` · 7 ticket(s) ouvert(s) · 0 % fait (0/14 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-11)

- **Arrêt** — DS-005 en cours : programme des votes écrit dans worker/ (Cloudflare Workers + D1 : migrations/0001_tables.sql et 0002_miniatures.sql, src/index.js, wrangler.toml), vérifié en local par worker/test/essai.mjs (50/50). Rangé sur lot/racing-club-podcast (65b071b), non envoyé. Rien en ligne, page pas encore branchée. Guillaume a dit oui à la mise en ligne.
- **Reste** — 1) Guillaume lance « npx wrangler login » dans worker/ (autorisation à lui). 2) wrangler d1 create racing-club-votes, reporter database_id dans wrangler.toml, d1 migrations apply --remote, secret put SEL, deploy ; route dartois.studio/api/* si le domaine passe par le proxy Cloudflare (sinon adresse workers.dev) ; vérifier GET /api/etat. 3) Brancher racing-club-podcast/index.html (fin de DS-005, puis DS-006 à DS-008). Retirer les adresses localhost de ORIGINES en ligne (DS-011).

## But

Faire de dartois.studio/racing-club-podcast/ une vraie page, à partir de la maquette retenue (lot Miniatures Racing Club) : votes réels des auditeurs — duels de la journée, podium, prix —, classement du championnat et Racing Awards calculés sur les votes de tous, miniatures et liens d'épisodes réels, plus de « résultats factices ». Le site est statique (GitHub Pages) : où garder les votes de tous les auditeurs est la première décision du lot. Le lot se clôt quand la page en ligne enregistre et affiche les vrais votes.

## Tickets ouverts (7)

- DS-005 · P2 · En cours · L-racing-club-podcast — Choisir où garder les votes et le brancher à la page

  Le site est statique (GitHub Pages) : il ne peut pas garder les votes de tous les auditeurs. Comparer les solutions possibles (service de base de données hébergé, petite fonction en ligne…), coût, limites gratuites, protection contre les abus ; Guillaume choisit. Puis brancher la page racing-club-podcast/ dessus. Ce choix conditionne tous les autres tickets du lot, y compris le back-office. Choisi le 11/12 : Cloudflare (Workers + D1), voir décisions. Écrit le 11/12, dossier worker/ : base (tables miniatures, scores, votants, duels, choix, palmares ; les 36 miniatures de la maquette), programme à trois adresses — GET /api/etat (miniatures, championnat, Racing Awards), POST /api/duel, POST /api/prix — avec les règles de la maquette (victoire 3, nul 1, exploit +1 à 5 places d'écart, seulement entre miniatures à 12 matchs ou plus) ; classement et awards tenus dans des compteurs, pas recomptés à chaque visite. Contre les abus : votes acceptés seulement depuis dartois.studio, jamais deux fois le même duel par votant, par heure 20 nouveaux votants et 300 duels par adresse, 100 duels par votant, votant bloqué refusé ; adresse jamais gardée en clair (empreinte avec un secret). Vérifié en local (wrangler dev) par worker/test/essai.mjs : 50 vérifications réussies. Mis en ligne le 11/12 sur le compte Cloudflare de Guillaume : base D1 racing-club-votes (région Europe de l'Ouest, identifiant dans wrangler.toml, tables et 36 miniatures posées), secret SEL tiré au sort et gardé chez Cloudflare seulement, programme à l'adresse https://racing-club-votes.plaisantguillaume.workers.dev. Le domaine dartois.studio a ses serveurs de noms chez Cloudflare mais le site va en direct vers GitHub, sans le relais Cloudflare : pas d'adresse dartois.studio/api/… sans changer ce réglage, d'où l'adresse workers.dev. Vérifié en ligne sans écrire de vote : GET /api/etat répond 200 avec les 36 miniatures, vote venu d'un autre site refusé (403), demande mal formée refusée (400), autorisation du navigateur (CORS) accordée à dartois.studio, adresse inconnue 404. Reste : brancher la page dessus.

- DS-006 · P2 · À faire · L-racing-club-podcast — Demander un nom avant de voter, sans inscription

  Demandé par Guillaume le 11/12 : un nom avant de voter, sans inscription (pas de compte, pas de mot de passe, pas d'e-mail). Principe : au premier vote, la page demande un pseudo ; le navigateur garde ce pseudo et un identifiant tiré au sort, pour ne plus le redemander ; chaque vote part avec les deux. Limites assumées : rien ne prouve qui est la personne, un autre navigateur ou une fenêtre privée donne un nouvel identifiant — le back-office sert à nettoyer ces cas.

- DS-007 · P2 · À faire · L-racing-club-podcast — Enregistrer les votes : duels, podium, prix

  Les duels de la journée, le podium 🥇🥈🥉 et les 5 prix facultatifs, tels que la maquette retenue les présente, partent vers le stockage choisi, avec le pseudo et l'identifiant du votant. Chaque vote compte tout de suite, comme dans la maquette.

- DS-008 · P2 · À faire · L-racing-club-podcast — Calculer et afficher le vrai classement et les vrais Racing Awards

  Remplacer les résultats factices de la maquette : classement du championnat (J, V, N, D, %, Pts ; victoire 3, nul 1, exploit +1), leader puis GOAT en fin de saison, Racing Awards (prix de tous les auditeurs additionnés), tout calculé sur les vrais votes, sans compter ceux supprimés dans le back-office.

- DS-009 · P2 · À faire · L-racing-club-podcast — Back-office : voir qui a voté, supprimer spams et doublons

  Demandé par Guillaume le 11/12 : une page réservée (Guillaume seul y accède) pour voir qui a voté — pseudo, date, votes — et supprimer les spams et les doublons. Une suppression retire ces votes du classement et des Racing Awards.

- DS-010 · P2 · À faire · L-racing-club-podcast — Back-office : gérer les miniatures et les liens d'épisodes du site

  Demandé par Guillaume le 11/12 : dans le back-office, choisir les miniatures incluses dans le site, ajouter celle de la semaine, avec son numéro d'épisode et le lien vers l'épisode, en retirer une. Remplace la liste écrite en dur dans la maquette. Images allégées (WebP), comme décidé au lot Miniatures Racing Club.

- DS-011 · P2 · À faire · L-racing-club-podcast — Finitions : retirer les mentions de maquette, limiter les votes abusifs

  Retirer de la page les mentions de maquette (« résultats factices », « votes factices », « maquette v3 »), limiter les votes abusifs côté stockage (nombre de votes par identifiant et par période), vérifier la page en ligne sur ordinateur et téléphone.


## Décisions (3)

- 📌 2026-12-11 — Découpage du lot validé par Guillaume : DS-005 à DS-011, une seule PR. Ajouts de Guillaume : un back-office réservé pour voir qui a voté, supprimer spams et doublons (DS-009) et gérer les miniatures du site (DS-010, remplace « mettre les vraies miniatures et liens d'épisodes »).
- 📌 2026-12-11 — Pas d'inscription, choisi par Guillaume : un nom est demandé avant de voter (DS-006), sans compte, mot de passe ni e-mail. Le navigateur garde le pseudo et un identifiant tiré au sort ; rien ne prouve qui vote, un autre navigateur ou une fenêtre privée repart de zéro — le back-office (DS-009) nettoie les doublons.
- 📌 2026-12-11 — Les votes sont gardés sur Cloudflare (Workers + base D1), choisi par Guillaume, qui a déjà un compte Cloudflare (DS-005) : chaque vote passe par un petit programme en ligne qui vérifie et limite (meilleure protection contre le spam sans inscription), pas de mise en pause, 100 000 lignes écrites gratuites par jour, soit environ 800 visites complètes (mesuré le 11/12 sur la base d'essai : un duel écrit 5 lignes, index compris, une visite complète environ 125 ; l'estimation de départ, 4 000 visites, oubliait les index) ; au-delà, l'offre payante de Cloudflare. Accès réservé au back-office par code reçu par e-mail (Cloudflare Access). Écartés : Supabase (mis en pause après 7 jours sans activité, gênant pour un vote ponctuel), Firebase (20 000 enregistrements par jour, trop juste le jour d'un épisode).
