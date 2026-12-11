# Suivi dartois-studio

_Généré le 11/12/2026 21:37:48 par `.claude\generate-suivi.ps1`. Source de vérité : `suivi.json` — ne pas éditer ce .md à la main._

_Convention : au terme du code, chaque IA renseigne `codedWith` sur chaque ticket avec son nom exact avant tout passage à `Fait`._

## Résumé

| Statut | P0 | P1 | P2 | P3 | Total |
|---|---:|---:|---:|---:|---:|
| À faire | 0 | 0 | 6 | 0 | 6 |
| En cours | 0 | 0 | 1 | 0 | 1 |
| En PR | 0 | 0 | 0 | 0 | 0 |
| Fait | 0 | 0 | 4 | 0 | 4 |
| Parké | 0 | 0 | 0 | 0 | 0 |
| Abandonné | 0 | 0 | 0 | 0 | 0 |
| **Total** | 0 | 0 | 11 | 0 | **11** |

## Par lot

### Miniatures Racing Club — 4
_Objectif : Une page du site dartois.studio qui met en avant les miniatures YouTube du Racing Club Podcast, fait voter les auditeurs et renvoie vers les épisodes, pour faire du trafic et des vues. Le lot se clôt quand la maquette est validée par Guillaume ; le vrai code sera un lot à part._
_statut : Déployé · PR #1 (mergée le 2026-12-11) · branche `lot/miniatures-racing-club`_
Parcours : ~~Modifié~~ → ~~Rangé (commit)~~ → ~~Envoyé (push)~~ → ~~Proposé (PR)~~ → ~~Intégré (merge)~~ → ~~Déployé (déploiement)~~ → **[ Terminé ]**
> ↩ **Reprise** 2026-12-11 — arrêt : Lot clos le 11/12 : PR #1 intégrée (58ad555), maquette retenue publiée à dartois.studio/racing-club-podcast/ (racing-club-podcast/index.html, ex duel.html ; images restées dans maquettes/racing-club/), vérifiée en ligne (28 images). Lot marqué Déployé dans suivi.json, sur main. · reste : 1) Le changement du suivi (statut Déployé, PR merged) est modifié sur main, non rangé : il part avec le premier commit du prochain lot, choix de Guillaume. 2) Le vrai code de la page racing-club-podcast est un lot à part, à ouvrir dans le tracker.
> 📌 2026-12-11 — Un seul parcours, évident dès l'arrivée : voter, puis le classement, puis la collection. Écartés après essai : le paquet à ouvrir, les onglets Album / Arène, les raretés Rare / Légendaire (« on ne comprend pas ce qu'il faut faire »).
> 📌 2026-12-11 — Le duel (v1, maquettes/racing-club/index.html) est écarté, même avec catégories : trop contraint, catégories en petit et rotation imposée. On poursuit la v2 (v2.html) : une miniature à la fois, trophées libres en gros boutons.
> 📌 2026-12-11 — Les maquettes et leurs images (PNG, 125 Mo) restent hors du site en ligne et ne sont pas rangées : images à alléger (WebP ~100 Ko) avant tout envoi sur le dépôt public.
> 📌 2026-12-11 — Catégories (DS-001) : un trophée par élément de la miniature — 🎨 La plus belle image (l'image seule), 🎣 Le meilleur titre (jeu de mots ou réf : la réf vit ici), ❤️ Le plus beau souvenir (le moment du club qu'elle rappelle). Le GOAT sort des trophées libres : il recoupait tout ; il reviendra rare, avec DS-002. Écartés : une catégorie par émotion (fou rire, frissons, seum), et l'actuel sans GOAT (« drôle » recoupe « titre »).
> 📌 2026-12-11 — Hiérarchie (DS-002) : un podium pour tous — 3 médailles 🥇🥈🥉 pour toute la collection, qui font le classement général (3, 2, 1 points) — et, pour ceux qui veulent aller plus loin, une tier list S/A/B/C. La tier list reste hors du parcours de vote (sa propre fenêtre) pour garder un seul parcours évident. Écartés : un seul GOAT (classement plat sous le top 5), une note sur 5 (notes tassées, doublon avec les trophées).
> 📌 2026-12-11 — Le vote passe à la manière des Oscars : une catégorie à la fois, peu de miniatures à choisir par catégorie, GOAT à 1 seul choix ; une tier list en option. Cinq catégories, retenues par Guillaume : 🐐 GOAT, 😂 La plus drôle, 💔 Le plus beau seum, 🎬 Meilleure réf, 🎣 Meilleur titre. Abandonnés, ceux de v2 : le podium 🥇🥈🥉 et les trophées libres — les médailles et les prix se marchaient dessus, et choisir puis passer à la suivante demandait trop de clics. Écartées comme catégories : plus belle image, plus beau souvenir, cringe, visionnaire, meilleure tête. Avant de refaire la maquette publique, Guillaume range lui-même ses miniatures avec l'outil de tri (DS-004, maquettes/racing-club/tri.html).
> 📌 2026-12-11 — Images des maquettes allégées avant le premier envoi sur GitHub, choisi par Guillaume : les 92 miniatures passent en WebP (qualité 80, même taille, 127 Mo → 11,6 Mo, 126 Ko en moyenne) et seuls les WebP sont rangés ; les trois commits du lot ont été refaits pour qu'aucun PNG ne parte sur le dépôt public. Les PNG d'origine restent sur le disque, ignorés par git (.gitignore : maquettes/**/*.png), et l'ancienne version est gardée en local sur la branche sauvegarde/miniatures-png, jamais envoyée. Écartés : envoyer les PNG tels quels (contraire à la décision précédente, irréversible), envoyer le code sans les images.
> 📌 2026-12-11 — Les maquettes peuvent être en ligne, choisi par Guillaume : intégrer la PR du lot les publie sur dartois.studio/maquettes/racing-club/ (images en WebP). Remplace le « restent hors du site en ligne » de la décision sur les images PNG. Les fichiers d'essai de maquettes/ (JSON et paquet zip de l'outil de tri) restent sur le disque, ignorés par git : Guillaume n'a pas fini de s'en servir.
> 📌 2026-12-11 — Brainstorming DS-001/DS-002, choisi par Guillaume : le vote public se fait par « nominés », à la manière des Oscars — un écran par catégorie, l'auditeur choisit 1 miniature parmi les nominés de la catégorie, puis passe à la suivante ; à la fin, ses gagnants de chaque catégorie s'affrontent en finale et il en garde un seul, son GOAT. La hiérarchie (DS-002) en découle : un gagnant par catégorie, un seul GOAT au-dessus. Une miniature peut être nominée dans plusieurs catégories (sinon une miniature forte à la fois en image et en titre serait éliminée de l'une des deux). Écartés : toutes les miniatures en concurrence dans chaque catégorie (36 à départager à chaque fois), la tier list seule, un GOAT choisi parmi les 36.
> 📌 2026-12-11 — Le vote se fait en deux temps séparés, choisi par Guillaume (remplace la finale GOAT entre gagnants de la décision précédente, et revient sur le duel écarté de la v1) : 1) un duel court — deux miniatures, « laquelle est la meilleure ? », 10 duels par visite (et « encore 10 » au choix) ; ce sont les duels de tous les auditeurs additionnés qui font le classement général, le GOAT et le podium ; sans catégories dans le duel. 2) les Racing Awards, à part et pour le plaisir — catégories et nominés (une miniature peut être nominée dans plusieurs), choisis sans doute par la rédaction, un choix par catégorie, sans effet sur le classement ni sur le GOAT. Raison : les meilleures miniatures sont presque toutes dans « image » et « réf », des catégories déséquilibrées ne doivent pas désigner le GOAT. Écartés : la finale entre gagnants de catégories, le tournoi « 1 parmi 4 » (GOAT personnel en 13 écrans).
> 📌 2026-12-11 — Règles du duel, retenues par Guillaume pour la maquette : chaque miniature joue à peu près le même nombre de matchs (classement affiché comme un tableau de championnat : joués, victoires, défaites, %) ; une fois les premiers résultats connus, des duels entre miniatures de niveau proche ; un bouton « Impossible de choisir » compté comme match nul ; gauche/droite tirées au sort, même format des deux côtés, jamais deux fois le même duel pour une personne ; une nouvelle miniature joue d'abord quelques matchs en priorité ; l'exploit (une miniature mal classée qui bat une favorite : petite animation, et plus de points) ; le classement qui bouge (« Ép. 33 : +2 places » juste après le vote). Écartés : le « taux de Visionnaire » (pas compris tel qu'expliqué), le coup de cœur compté à part (un choix de plus, trop), le derby de la semaine (le vote sera sans doute ponctuel, pas un rendez-vous suivi).
> 📌 2026-12-11 — Duel court revu avec Guillaume après la maquette duel.html : une visite = une journée de championnat, 18 duels où chaque miniature joue une fois (nombre impair : une exemptée), « Arrêter là » à tout moment, chaque vote compte tout de suite. Après la journée, l'auditeur fait « Mon podium » 🥇🥈🥉 (une médaille par miniature, choisie directement), puis 5 prix facultatifs, chacun expliqué en une phrase : 🎨 La plus belle image, 😂 La plus drôle, 💔 Le plus grand seum, 🎣 Le meilleur titre, 🎬 La meilleure réf ; le tout fait l'image story à partager (podium en tête, prix deux par ligne), sans effet sur le classement. La 1re du championnat est le leader pendant la saison, sacrée GOAT à la clôture ; le mot GOAT est réservé au club. Crédit « Miniatures réalisées chaque semaine par Dartois Studio », avec le logo, en pied de page et sur l'image story. Écartés : 10 duels (une journée est plus juste et plus simple à dire) ; les matchs couperet (comptés, ils faussent le championnat : nombre de matchs inégal, mêmes affiches ; non comptés, ils allongent le parcours) ; « Mon GOAT » côté auditeur (deux GOAT différents).
> 📌 2026-12-11 — Partage de « Mes Racing Awards » en trois formats, retenus par Guillaume dans duel.html : story 1080×1920 (9:16), post Instagram 1080×1350 (4:5), post X 1600×900 (16:9), un onglet chacun dans la fenêtre de partage. Story : la 2e, la 3e et les prix à la même taille, deux par ligne, la 1re prend la hauteur libre. Instagram et X : mosaïque, la 1re sur 2 × 2 cases, prix trois (Instagram) ou quatre (X) par ligne, limités par la largeur. Écartés : les prix trois par ligne dans la story (trop petits, refusé par Guillaume) ; Instagram carré 1080×1080 ou 3:4 1080×1440, X 1200×675.
> 📌 2026-12-11 — Adresse publique de la maquette retenue, choisie par Guillaume : dartois.studio/racing-club-podcast/. duel.html devient racing-club-podcast/index.html ; ses images et logos restent dans maquettes/racing-club/ (chemins en ../maquettes/racing-club/), pour ne pas déplacer les PNG d'origine ni casser l'outil de tri. Les autres maquettes (v1, v2, tri, palette) restent en ligne sous dartois.studio/maquettes/racing-club/.
- DS-001 · P2 · **Fait** · _Idée_ — Repenser les catégories de trophées · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Facile** · Conseillé **Haiku 4.5**
- DS-002 · P2 · **Fait** · _UI & UX_ — Hiérarchie entre miniatures : les trophées libres les mettent toutes à égalité · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Moyen** · Conseillé **Sonnet 5.5**
- DS-003 · P2 · **Fait** · _Bug_ — Pop-up « Tes Racing Awards » : bande d'adresse coupée en bas de la story · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Facile** · Conseillé **Haiku 4.5**
- DS-004 · P2 · **Fait** · _Feature_ — Outil de tri des miniatures (back-office) : grille, catégories, rangement · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Moyen** · Conseillé **Sonnet 5.5**

### Racing Club Podcast — vrai code — 7
_Objectif : Faire de dartois.studio/racing-club-podcast/ une vraie page, à partir de la maquette retenue (lot Miniatures Racing Club) : votes réels des auditeurs — duels de la journée, podium, prix —, classement du championnat et Racing Awards calculés sur les votes de tous, miniatures et liens d'épisodes réels, plus de « résultats factices ». Le site est statique (GitHub Pages) : où garder les votes de tous les auditeurs est la première décision du lot. Le lot se clôt quand la page en ligne enregistre et affiche les vrais votes._
_statut : En cours · branche `lot/racing-club-podcast`_
Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé
> ↩ **Reprise** 2026-12-11 — arrêt : DS-005 en cours : programme des votes écrit dans worker/ (Cloudflare Workers + D1 : migrations/0001_tables.sql et 0002_miniatures.sql, src/index.js, wrangler.toml), vérifié en local par worker/test/essai.mjs (50/50). Rangé sur lot/racing-club-podcast (65b071b), non envoyé. Rien en ligne, page pas encore branchée. Guillaume a dit oui à la mise en ligne. · reste : 1) Guillaume lance « npx wrangler login » dans worker/ (autorisation à lui). 2) wrangler d1 create racing-club-votes, reporter database_id dans wrangler.toml, d1 migrations apply --remote, secret put SEL, deploy ; route dartois.studio/api/* si le domaine passe par le proxy Cloudflare (sinon adresse workers.dev) ; vérifier GET /api/etat. 3) Brancher racing-club-podcast/index.html (fin de DS-005, puis DS-006 à DS-008). Retirer les adresses localhost de ORIGINES en ligne (DS-011).
> 📌 2026-12-11 — Découpage du lot validé par Guillaume : DS-005 à DS-011, une seule PR. Ajouts de Guillaume : un back-office réservé pour voir qui a voté, supprimer spams et doublons (DS-009) et gérer les miniatures du site (DS-010, remplace « mettre les vraies miniatures et liens d'épisodes »).
> 📌 2026-12-11 — Pas d'inscription, choisi par Guillaume : un nom est demandé avant de voter (DS-006), sans compte, mot de passe ni e-mail. Le navigateur garde le pseudo et un identifiant tiré au sort ; rien ne prouve qui vote, un autre navigateur ou une fenêtre privée repart de zéro — le back-office (DS-009) nettoie les doublons.
> 📌 2026-12-11 — Les votes sont gardés sur Cloudflare (Workers + base D1), choisi par Guillaume, qui a déjà un compte Cloudflare (DS-005) : chaque vote passe par un petit programme en ligne qui vérifie et limite (meilleure protection contre le spam sans inscription), pas de mise en pause, 100 000 lignes écrites gratuites par jour, soit environ 800 visites complètes (mesuré le 11/12 sur la base d'essai : un duel écrit 5 lignes, index compris, une visite complète environ 125 ; l'estimation de départ, 4 000 visites, oubliait les index) ; au-delà, l'offre payante de Cloudflare. Accès réservé au back-office par code reçu par e-mail (Cloudflare Access). Écartés : Supabase (mis en pause après 7 jours sans activité, gênant pour un vote ponctuel), Firebase (20 000 enregistrements par jour, trop juste le jour d'un épisode).
- DS-005 · P2 · **En cours** · _Feature_ — Choisir où garder les votes et le brancher à la page
- DS-006 · P2 · **À faire** · _Feature_ — Demander un nom avant de voter, sans inscription
- DS-007 · P2 · **À faire** · _Feature_ — Enregistrer les votes : duels, podium, prix
- DS-008 · P2 · **À faire** · _Feature_ — Calculer et afficher le vrai classement et les vrais Racing Awards
- DS-009 · P2 · **À faire** · _Feature_ — Back-office : voir qui a voté, supprimer spams et doublons
- DS-010 · P2 · **À faire** · _Feature_ — Back-office : gérer les miniatures et les liens d'épisodes du site
- DS-011 · P2 · **À faire** · _UI & UX_ — Finitions : retirer les mentions de maquette, limiter les votes abusifs

## Détail par statut

### À faire (6)

#### DS-006 · Feature · P2 · 
**Demander un nom avant de voter, sans inscription**

Demandé par Guillaume le 11/12 : un nom avant de voter, sans inscription (pas de compte, pas de mot de passe, pas d'e-mail). Principe : au premier vote, la page demande un pseudo ; le navigateur garde ce pseudo et un identifiant tiré au sort, pour ne plus le redemander ; chaque vote part avec les deux. Limites assumées : rien ne prouve qui est la personne, un autre navigateur ou une fenêtre privée donne un nouvel identifiant — le back-office sert à nettoyer ces cas.

<sub>créé le 2026-12-11T20:17:31.785Z</sub>

#### DS-007 · Feature · P2 · 
**Enregistrer les votes : duels, podium, prix**

Les duels de la journée, le podium 🥇🥈🥉 et les 5 prix facultatifs, tels que la maquette retenue les présente, partent vers le stockage choisi, avec le pseudo et l'identifiant du votant. Chaque vote compte tout de suite, comme dans la maquette.

<sub>créé le 2026-12-11T20:17:32.051Z</sub>

#### DS-008 · Feature · P2 · 
**Calculer et afficher le vrai classement et les vrais Racing Awards**

Remplacer les résultats factices de la maquette : classement du championnat (J, V, N, D, %, Pts ; victoire 3, nul 1, exploit +1), leader puis GOAT en fin de saison, Racing Awards (prix de tous les auditeurs additionnés), tout calculé sur les vrais votes, sans compter ceux supprimés dans le back-office.

<sub>créé le 2026-12-11T20:17:32.328Z</sub>

#### DS-009 · Feature · P2 · 
**Back-office : voir qui a voté, supprimer spams et doublons**

Demandé par Guillaume le 11/12 : une page réservée (Guillaume seul y accède) pour voir qui a voté — pseudo, date, votes — et supprimer les spams et les doublons. Une suppression retire ces votes du classement et des Racing Awards.

<sub>créé le 2026-12-11T20:17:32.595Z</sub>

#### DS-010 · Feature · P2 · 
**Back-office : gérer les miniatures et les liens d'épisodes du site**

Demandé par Guillaume le 11/12 : dans le back-office, choisir les miniatures incluses dans le site, ajouter celle de la semaine, avec son numéro d'épisode et le lien vers l'épisode, en retirer une. Remplace la liste écrite en dur dans la maquette. Images allégées (WebP), comme décidé au lot Miniatures Racing Club.

<sub>créé le 2026-12-11T20:17:32.862Z</sub>

#### DS-011 · UI & UX · P2 · 
**Finitions : retirer les mentions de maquette, limiter les votes abusifs**

Retirer de la page les mentions de maquette (« résultats factices », « votes factices », « maquette v3 »), limiter les votes abusifs côté stockage (nombre de votes par identifiant et par période), vérifier la page en ligne sur ordinateur et téléphone.

<sub>créé le 2026-12-11T20:17:33.120Z</sub>

### En cours (1)

#### DS-005 · Feature · P2 · 
**Choisir où garder les votes et le brancher à la page**

Le site est statique (GitHub Pages) : il ne peut pas garder les votes de tous les auditeurs. Comparer les solutions possibles (service de base de données hébergé, petite fonction en ligne…), coût, limites gratuites, protection contre les abus ; Guillaume choisit. Puis brancher la page racing-club-podcast/ dessus. Ce choix conditionne tous les autres tickets du lot, y compris le back-office. Choisi le 11/12 : Cloudflare (Workers + D1), voir décisions. Écrit le 11/12, dossier worker/ : base (tables miniatures, scores, votants, duels, choix, palmares ; les 36 miniatures de la maquette), programme à trois adresses — GET /api/etat (miniatures, championnat, Racing Awards), POST /api/duel, POST /api/prix — avec les règles de la maquette (victoire 3, nul 1, exploit +1 à 5 places d'écart, seulement entre miniatures à 12 matchs ou plus) ; classement et awards tenus dans des compteurs, pas recomptés à chaque visite. Contre les abus : votes acceptés seulement depuis dartois.studio, jamais deux fois le même duel par votant, par heure 20 nouveaux votants et 300 duels par adresse, 100 duels par votant, votant bloqué refusé ; adresse jamais gardée en clair (empreinte avec un secret). Vérifié en local (wrangler dev) par worker/test/essai.mjs : 50 vérifications réussies. Mis en ligne le 11/12 sur le compte Cloudflare de Guillaume : base D1 racing-club-votes (région Europe de l'Ouest, identifiant dans wrangler.toml, tables et 36 miniatures posées), secret SEL tiré au sort et gardé chez Cloudflare seulement, programme à l'adresse https://racing-club-votes.plaisantguillaume.workers.dev. Le domaine dartois.studio a ses serveurs de noms chez Cloudflare mais le site va en direct vers GitHub, sans le relais Cloudflare : pas d'adresse dartois.studio/api/… sans changer ce réglage, d'où l'adresse workers.dev. Vérifié en ligne sans écrire de vote : GET /api/etat répond 200 avec les 36 miniatures, vote venu d'un autre site refusé (403), demande mal formée refusée (400), autorisation du navigateur (CORS) accordée à dartois.studio, adresse inconnue 404. Reste : brancher la page dessus.

<sub>créé le 2026-12-11T20:17:31.516Z · maj 2026-12-11T21:30:00.000Z</sub>

### Fait (4)

#### DS-001 · Idée · P2 · Maquettes
**Repenser les catégories de trophées**

GOAT et « la plus belle » se recoupent ; « meilleure réf » entrerait en collision avec « meilleur titre ». Trouver 3 ou 4 catégories nettement distinctes. Maquetté le 11/12 dans v2.html, à faire valider par Guillaume : 3 trophées, un par élément de la miniature (🎨 La plus belle image, 🎣 Le meilleur titre, ❤️ Le plus beau souvenir) ; boutons, Racing Awards, classements et story passés à 3. Le 11/12, Guillaume ne tranche pas encore la clôture (ni Fait ni Parké) : il veut refaire un brainstorming pour trouver la meilleure version. Brainstorming du 11/12 : principe des nominés retenu (voir décisions). Reste ouvert : quelles catégories — Guillaume en veut moins que les 7 de son tri (Coupe de France, seum, réf, titre, belle image, (Pas) Visionnaire, détournement), sans trancher le nombre (pistes : 3, 4 ou 5). Le choix des catégories et des nominés reviendrait sans doute à la rédaction du podcast, avec l'outil de tri (une miniature dans plusieurs catégories possible ; « Créer le paquet » pour le leur envoyer). Idée de Guillaume le 11/12 : après ses 10 duels, l'auditeur remet ses propres prix et les partage — 🐐 Mon GOAT, 🎨 La plus belle image, 😂 La plus drôle, 💔 Le plus grand seum, 🎣 Le meilleur titre, 🎬 La meilleure réf. Maquetté le 11/12 dans duel.html, à faire valider : prix facultatifs, une miniature par prix (la même peut en avoir plusieurs), choisie parmi celles de ses duels (les autres à un clic), image story « Mes Racing Awards » ; sans effet sur le classement. Les Racing Awards du public additionnent ces prix, sauf le GOAT : celui du club reste la 1re du championnat. Revu le 11/12 dans duel.html (voir décisions) : « Mon GOAT » remplacé par « Mon podium » 🥇🥈🥉, 5 prix facultatifs avec une phrase d'explication chacun, image story avec podium et prix plus grands, crédit Dartois Studio ; à faire valider par Guillaume. Validé par Guillaume le 11/12 après ses retours sur duel.html, tous faits : image story remise en page (prix deux par ligne), partage en trois formats (story, post Instagram, post X), logo Dartois Studio dans l'en-tête. Clos avec la maquette.

<sub>créé le 2026-12-11T10:49:15.757Z · maj 2026-12-11T19:46:30.487Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Facile · Conseillé Haiku 4.5</sub>

#### DS-002 · UI & UX · P2 · Maquettes
**Hiérarchie entre miniatures : les trophées libres les mettent toutes à égalité**

Guillaume juge que certaines sont meilleures que d'autres. Pistes : GOAT rare (un seul ou quelques-uns par votant), note, ou tier list. Maquetté le 11/12 dans v2.html, à faire valider par Guillaume : ligne « Sur ton podium ? » 🥇🥈🥉 sous les trophées (3 médailles pour toute la collection, une par miniature, une médaille redonnée change de miniature), « Classement général » en points podium ouvert par défaut dans les Racing Awards et dans la fiche, story « Mon podium » ; tier list S/A/B/C en option (bouton sous la frise, toucher puis ranger, ou glisser), sans effet sur le classement. Le 11/12, Guillaume ne tranche pas encore la clôture (ni Fait ni Parké) : il veut refaire un brainstorming pour trouver la meilleure version. Brainstorming du 11/12 : réglé par le principe des nominés — un gagnant par catégorie, puis une finale entre les gagnants de l'auditeur pour son GOAT (voir décisions). Le podium 🥇🥈🥉 et la tier list de v2 ne sont pas repris. Remplacé le même jour : le classement vient d'un duel court (10 duels par visite, duels de tous les auditeurs additionnés), les Racing Awards à part n'y comptent pas (voir décisions). Maquetté le 11/12 dans duel.html (v3), à faire valider par Guillaume : 10 duels par visite (gauche/droite au sort, « Impossible de choisir » = nul, jamais deux fois le même duel, la nouvelle miniature joue en priorité, niveaux proches ensuite) ; après chaque vote, rang des deux miniatures et « Ép. 33 : +2 places » ; exploit à 5 places d'écart (+1 pt, animation) ; bilan des 10 duels (choix, places gagnées, GOAT du club) ; classement général en tableau de championnat (J, V, N, D, %, Pts ; victoire 3, nul 1), podium et GOAT = 1re. Résultats factices, tirés du tri de Guillaume. Revu le 11/12 dans duel.html (voir décisions) : journée de 18 duels, leader puis GOAT en fin de saison ; à faire valider par Guillaume. Validé par Guillaume le 11/12 après ses retours sur duel.html, tous faits : indications « Ép. 14 : +1 place » gardées pendant tout le duel suivant (atténuées, « Ton dernier vote »), actions de fin de journée hiérarchisées (« Faire mon podium » en grand bouton doré, « Une autre journée » en secondaire, « Voir tout le classement » en simple lien).

<sub>créé le 2026-12-11T10:49:15.939Z · maj 2026-12-11T19:46:30.487Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Moyen · Conseillé Sonnet 5.5</sub>

#### DS-003 · Bug · P2 · Maquettes
**Pop-up « Tes Racing Awards » : bande d'adresse coupée en bas de la story**

Capture de Guillaume : la story (9:16) est plus haute que la fenêtre, la bande jaune dartois.studio/racing-club est cachée en bas. Corrigé le 11/12 dans v2.html, à faire valider par Guillaume : le contenu (517 px) dépassait la story (498 px) ; grille des trophées ramenée à 80 % de la largeur, tailles internes en cqw pour que la story se réduise d'un bloc, hauteur limitée à la fenêtre. Vérifié à 1024×768, 1280×520 et 375×667, avec et sans trophées. Validé par Guillaume le 11/12.

<sub>créé le 2026-12-11T10:49:16.101Z · maj 2026-12-11T19:46:30.487Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Facile · Conseillé Haiku 4.5</sub>

#### DS-004 · Feature · P2 · Maquettes
**Outil de tri des miniatures (back-office) : grille, catégories, rangement**

Avant de refaire la maquette publique en vote « à la Oscars », Guillaume veut voir toutes ses miniatures et les ranger lui-même dans des catégories qu'il crée. Fait le 11/12 : maquettes/racing-club/tri.html, un seul fichier. Grande grille (format YouTube ou carré, taille réglable, clic = agrandir), catégories à créer, renommer, réordonner, supprimer (emoji + nom + maximum facultatif ; GOAT = 1, une autre miniature remplace la précédente). On choisit une catégorie (ou touche 1 à 9) puis on clique les miniatures ; glisser-déposer possible ; une miniature peut être dans plusieurs catégories. Enregistrement automatique dans le navigateur, export et import JSON. Liste des fichiers écrite dans la page (commentaire en tête pour la régénérer). Vérifié dans le navigateur le 11/12 : création, rangement, maximum, rechargement, renommage, suppression + Annuler, agrandissement + clavier, glisser-déposer, export puis import. Essayé par Guillaume le 11/12 : il manquait l'écriture automatique dans un fichier. Ajoutée le 11/12 : bouton « 🔄 Écriture auto » (Chrome et Edge seulement, caché ailleurs) ; on choisit le fichier une fois (ou celui de « Enregistrer »), puis chaque changement y est réécrit une demi-seconde après le dernier geste ; clic pour arrêter ; après fermeture, le navigateur peut redemander l'autorisation (bouton « ⏸ Auto en pause », un clic la redonne) ; fichier déplacé ou supprimé : bouton rouge pour en choisir un autre. Vérifié avec un fichier simulé (le navigateur de Claude ne sait pas écrire de fichier) : allumage, plusieurs changements = une écriture, pause puis reprise, fichier perdu puis reprise, arrêt ; lisible en clair et en sombre. Demandé ensuite par Guillaume (il avait créé une catégorie « Pas classé », pas pratique) : la vue « Par catégorie » montre en bas une section « 📥 Pas encore rangées » ; on en glisse une miniature vers une catégorie pour la ranger, une miniature glissée dedans sort de sa catégorie, clic = agrandir en feuilletant ces seules miniatures, « Voir dans la grille » ouvre le filtre correspondant. Vérifié dans le navigateur avec un tri modifié puis remis à l'identique. Refait le 11/12 à la demande de Guillaume, en deux colonnes sans onglets : miniatures à gauche, catégories à droite (la plus large, 36 % / 64 % au départ) ; la séparation se glisse pour changer la répartition (gardée, double-clic = réglage de départ), une taille réglable par colonne. Tout se range en glissant, plus de catégorie à choisir avant : de gauche vers une catégorie = ajouter (elle reste à gauche, plusieurs catégories possibles) ; dans une catégorie = changer sa place ; vers une autre catégorie = déplacer ; vers la gauche = retirer ; clic = agrandir ; Annuler sur chaque retrait ou déplacement. « Pas encore rangées » devient un filtre de la colonne de gauche. Vérifié dans le navigateur avec le tri de Guillaume : ajout, remplacement du GOAT, place visée, déplacement, retrait, réordonner, déjà dedans, catégorie pleine refusée, ordre des catégories, Annuler, séparation glissée à la souris, glisser réel à la souris, clair et sombre. Validé par Guillaume le 11/12.

<sub>créé le 2026-12-11T13:55:00.299Z · maj 2026-12-11T19:46:30.487Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Moyen · Conseillé Sonnet 5.5</sub>
