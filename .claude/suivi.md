# Suivi dartois-studio

_Généré le 11/12/2026 16:26:17 par `.claude\generate-suivi.ps1`. Source de vérité : `suivi.json` — ne pas éditer ce .md à la main._

_Convention : au terme du code, chaque IA renseigne `codedWith` sur chaque ticket avec son nom exact avant tout passage à `Fait`._

## Résumé

| Statut | P0 | P1 | P2 | P3 | Total |
|---|---:|---:|---:|---:|---:|
| À faire | 0 | 0 | 0 | 0 | 0 |
| En cours | 0 | 0 | 4 | 0 | 4 |
| En PR | 0 | 0 | 0 | 0 | 0 |
| Fait | 0 | 0 | 0 | 0 | 0 |
| Parké | 0 | 0 | 0 | 0 | 0 |
| Abandonné | 0 | 0 | 0 | 0 | 0 |
| **Total** | 0 | 0 | 4 | 0 | **4** |

## Par lot

### Miniatures Racing Club — 4
_Objectif : Une page du site dartois.studio qui met en avant les miniatures YouTube du Racing Club Podcast, fait voter les auditeurs et renvoie vers les épisodes, pour faire du trafic et des vues. Le lot se clôt quand la maquette est validée par Guillaume ; le vrai code sera un lot à part._
_statut : En cours · PR #1 (ouverte) · branche `lot/miniatures-racing-club`_
Parcours : ~~Modifié~~ → ~~Rangé (commit)~~ → ~~Envoyé (push)~~ → **[ Proposé (PR) ]** → Intégré (merge) → Déployé (déploiement) → Terminé
> ↩ **Reprise** 2026-12-11 — arrêt : Outil maquettes/racing-club/tri.html rangé sur lot/miniatures-racing-club : ec9106a (Enregistrer / Enregistrer sous… avec fenêtre de choix du dossier, repli téléchargement, Importer) et 72fa52f (bouton « Créer le paquet » = zip racing-club-tri/ : tri.html avec tri de départ, miniatures, logos, mon-tri.json, LISEZ-MOI). Essayé pour de bon par Guillaume (16:09) : un JSON et un zip de 77 fichiers sont apparus dans maquettes/, zip lisible. Maquettes v2/index rangées en b370984. Rien envoyé sur GitHub. · reste : 1) Envoyer la branche (push), puis proposer le lot. 2) Fichiers d'essai non rangés dans maquettes/ (racing-club-tri-2026-12-11.json, racing-club-tri-paquet-2026-12-11.zip, 97 Mo) : à supprimer ou à sortir du dépôt, ne pas les ranger. 3) Option non faite : écriture automatique du JSON dans un fichier choisi. 4) DS-003 story du pop-up de partage v2.html (bande d'adresse coupée) ; DS-001 3-4 catégories distinctes ; DS-002 hiérarchie (GOAT limité, note ou tier). Le paquet ne se crée que depuis un serveur (node serve-rc.js <port>, scratchpad), pas en file://.
> 📌 2026-12-11 — Un seul parcours, évident dès l'arrivée : voter, puis le classement, puis la collection. Écartés après essai : le paquet à ouvrir, les onglets Album / Arène, les raretés Rare / Légendaire (« on ne comprend pas ce qu'il faut faire »).
> 📌 2026-12-11 — Le duel (v1, maquettes/racing-club/index.html) est écarté, même avec catégories : trop contraint, catégories en petit et rotation imposée. On poursuit la v2 (v2.html) : une miniature à la fois, trophées libres en gros boutons.
> 📌 2026-12-11 — Les maquettes et leurs images (PNG, 125 Mo) restent hors du site en ligne et ne sont pas rangées : images à alléger (WebP ~100 Ko) avant tout envoi sur le dépôt public.
> 📌 2026-12-11 — Catégories (DS-001) : un trophée par élément de la miniature — 🎨 La plus belle image (l'image seule), 🎣 Le meilleur titre (jeu de mots ou réf : la réf vit ici), ❤️ Le plus beau souvenir (le moment du club qu'elle rappelle). Le GOAT sort des trophées libres : il recoupait tout ; il reviendra rare, avec DS-002. Écartés : une catégorie par émotion (fou rire, frissons, seum), et l'actuel sans GOAT (« drôle » recoupe « titre »).
> 📌 2026-12-11 — Hiérarchie (DS-002) : un podium pour tous — 3 médailles 🥇🥈🥉 pour toute la collection, qui font le classement général (3, 2, 1 points) — et, pour ceux qui veulent aller plus loin, une tier list S/A/B/C. La tier list reste hors du parcours de vote (sa propre fenêtre) pour garder un seul parcours évident. Écartés : un seul GOAT (classement plat sous le top 5), une note sur 5 (notes tassées, doublon avec les trophées).
> 📌 2026-12-11 — Le vote passe à la manière des Oscars : une catégorie à la fois, peu de miniatures à choisir par catégorie, GOAT à 1 seul choix ; une tier list en option. Cinq catégories, retenues par Guillaume : 🐐 GOAT, 😂 La plus drôle, 💔 Le plus beau seum, 🎬 Meilleure réf, 🎣 Meilleur titre. Abandonnés, ceux de v2 : le podium 🥇🥈🥉 et les trophées libres — les médailles et les prix se marchaient dessus, et choisir puis passer à la suivante demandait trop de clics. Écartées comme catégories : plus belle image, plus beau souvenir, cringe, visionnaire, meilleure tête. Avant de refaire la maquette publique, Guillaume range lui-même ses miniatures avec l'outil de tri (DS-004, maquettes/racing-club/tri.html).
> 📌 2026-12-11 — Images des maquettes allégées avant le premier envoi sur GitHub, choisi par Guillaume : les 92 miniatures passent en WebP (qualité 80, même taille, 127 Mo → 11,6 Mo, 126 Ko en moyenne) et seuls les WebP sont rangés ; les trois commits du lot ont été refaits pour qu'aucun PNG ne parte sur le dépôt public. Les PNG d'origine restent sur le disque, ignorés par git (.gitignore : maquettes/**/*.png), et l'ancienne version est gardée en local sur la branche sauvegarde/miniatures-png, jamais envoyée. Écartés : envoyer les PNG tels quels (contraire à la décision précédente, irréversible), envoyer le code sans les images.
> 📌 2026-12-11 — Les maquettes peuvent être en ligne, choisi par Guillaume : intégrer la PR du lot les publie sur dartois.studio/maquettes/racing-club/ (images en WebP). Remplace le « restent hors du site en ligne » de la décision sur les images PNG. Les fichiers d'essai de maquettes/ (JSON et paquet zip de l'outil de tri) restent sur le disque, ignorés par git : Guillaume n'a pas fini de s'en servir.
- DS-001 · P2 · **En cours** · _Idée_ — Repenser les catégories de trophées · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Facile** · Conseillé **Haiku 4.5**
- DS-002 · P2 · **En cours** · _UI & UX_ — Hiérarchie entre miniatures : les trophées libres les mettent toutes à égalité · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Moyen** · Conseillé **Sonnet 5.5**
- DS-003 · P2 · **En cours** · _Bug_ — Pop-up « Tes Racing Awards » : bande d'adresse coupée en bas de la story · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Facile** · Conseillé **Haiku 4.5**
- DS-004 · P2 · **En cours** · _Feature_ — Outil de tri des miniatures (back-office) : grille, catégories, rangement · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Moyen** · Conseillé **Sonnet 5.5**

## Détail par statut

### En cours (4)

#### DS-001 · Idée · P2 · Maquettes
**Repenser les catégories de trophées**

GOAT et « la plus belle » se recoupent ; « meilleure réf » entrerait en collision avec « meilleur titre ». Trouver 3 ou 4 catégories nettement distinctes. Maquetté le 11/12 dans v2.html, à faire valider par Guillaume : 3 trophées, un par élément de la miniature (🎨 La plus belle image, 🎣 Le meilleur titre, ❤️ Le plus beau souvenir) ; boutons, Racing Awards, classements et story passés à 3.

<sub>créé le 2026-12-11T10:49:15.757Z · maj 2026-12-11T14:55:00.000Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Facile · Conseillé Haiku 4.5</sub>

#### DS-002 · UI & UX · P2 · Maquettes
**Hiérarchie entre miniatures : les trophées libres les mettent toutes à égalité**

Guillaume juge que certaines sont meilleures que d'autres. Pistes : GOAT rare (un seul ou quelques-uns par votant), note, ou tier list. Maquetté le 11/12 dans v2.html, à faire valider par Guillaume : ligne « Sur ton podium ? » 🥇🥈🥉 sous les trophées (3 médailles pour toute la collection, une par miniature, une médaille redonnée change de miniature), « Classement général » en points podium ouvert par défaut dans les Racing Awards et dans la fiche, story « Mon podium » ; tier list S/A/B/C en option (bouton sous la frise, toucher puis ranger, ou glisser), sans effet sur le classement.

<sub>créé le 2026-12-11T10:49:15.939Z · maj 2026-12-11T15:20:00.000Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Moyen · Conseillé Sonnet 5.5</sub>

#### DS-003 · Bug · P2 · Maquettes
**Pop-up « Tes Racing Awards » : bande d'adresse coupée en bas de la story**

Capture de Guillaume : la story (9:16) est plus haute que la fenêtre, la bande jaune dartois.studio/racing-club est cachée en bas. Corrigé le 11/12 dans v2.html, à faire valider par Guillaume : le contenu (517 px) dépassait la story (498 px) ; grille des trophées ramenée à 80 % de la largeur, tailles internes en cqw pour que la story se réduise d'un bloc, hauteur limitée à la fenêtre. Vérifié à 1024×768, 1280×520 et 375×667, avec et sans trophées. Validé par Guillaume le 11/12.

<sub>créé le 2026-12-11T10:49:16.101Z · maj 2026-12-11T12:30:00.000Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Facile · Conseillé Haiku 4.5</sub>

#### DS-004 · Feature · P2 · Maquettes
**Outil de tri des miniatures (back-office) : grille, catégories, rangement**

Avant de refaire la maquette publique en vote « à la Oscars », Guillaume veut voir toutes ses miniatures et les ranger lui-même dans des catégories qu'il crée. Fait le 11/12 : maquettes/racing-club/tri.html, un seul fichier. Grande grille (format YouTube ou carré, taille réglable, clic = agrandir), catégories à créer, renommer, réordonner, supprimer (emoji + nom + maximum facultatif ; GOAT = 1, une autre miniature remplace la précédente). On choisit une catégorie (ou touche 1 à 9) puis on clique les miniatures ; glisser-déposer possible ; une miniature peut être dans plusieurs catégories. Enregistrement automatique dans le navigateur, export et import JSON. Liste des fichiers écrite dans la page (commentaire en tête pour la régénérer). Vérifié dans le navigateur le 11/12 : création, rangement, maximum, rechargement, renommage, suppression + Annuler, agrandissement + clavier, glisser-déposer, export puis import. À faire valider par Guillaume.

<sub>créé le 2026-12-11T13:55:00.299Z · maj 2026-12-11T16:00:00.000Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Moyen · Conseillé Sonnet 5.5</sub>
