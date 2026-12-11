# Suivi dartois-studio

_Généré le 11/12/2026 17:22:36 par `.claude\generate-suivi.ps1`. Source de vérité : `suivi.json` — ne pas éditer ce .md à la main._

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
> ↩ **Reprise** 2026-12-11 — arrêt : tri.html (DS-004) : écriture auto dans un fichier choisi (cfe6e0f, Chrome/Edge, testée avec un fichier simulé) et section « 📥 Pas encore rangées » en bas de la vue Par catégorie (1fc1ffc, testée). Rangés en local, pas envoyés. DS-003 reconfirmé validé par Guillaume. DS-001/DS-002 : clôture pas tranchée, Guillaume veut refaire un brainstorming. Son tri à jour : maquettes/racing-club-tri-2026-12-11.json. · reste : 1) Premier geste : refaire tri.html en deux colonnes, vignettes à gauche, catégories à droite, la colonne des catégories la plus large (demande de Guillaume, pas commencée). 2) Envoyer (push) les commits sur la PR #1, avec son accord. 3) Faire valider DS-004 dans Chrome ou Edge. 4) Brainstorming DS-001/DS-002, puis maquette publique en vote à la Oscars. 5) Clôture : dernier commit de la PR #1 (tickets à Fait avec codedWith, model, difficulty), puis retirer le brouillon.
> 📌 2026-12-11 — Un seul parcours, évident dès l'arrivée : voter, puis le classement, puis la collection. Écartés après essai : le paquet à ouvrir, les onglets Album / Arène, les raretés Rare / Légendaire (« on ne comprend pas ce qu'il faut faire »).
> 📌 2026-12-11 — Le duel (v1, maquettes/racing-club/index.html) est écarté, même avec catégories : trop contraint, catégories en petit et rotation imposée. On poursuit la v2 (v2.html) : une miniature à la fois, trophées libres en gros boutons.
> 📌 2026-12-11 — Les maquettes et leurs images (PNG, 125 Mo) restent hors du site en ligne et ne sont pas rangées : images à alléger (WebP ~100 Ko) avant tout envoi sur le dépôt public.
> 📌 2026-12-11 — Catégories (DS-001) : un trophée par élément de la miniature — 🎨 La plus belle image (l'image seule), 🎣 Le meilleur titre (jeu de mots ou réf : la réf vit ici), ❤️ Le plus beau souvenir (le moment du club qu'elle rappelle). Le GOAT sort des trophées libres : il recoupait tout ; il reviendra rare, avec DS-002. Écartés : une catégorie par émotion (fou rire, frissons, seum), et l'actuel sans GOAT (« drôle » recoupe « titre »).
> 📌 2026-12-11 — Hiérarchie (DS-002) : un podium pour tous — 3 médailles 🥇🥈🥉 pour toute la collection, qui font le classement général (3, 2, 1 points) — et, pour ceux qui veulent aller plus loin, une tier list S/A/B/C. La tier list reste hors du parcours de vote (sa propre fenêtre) pour garder un seul parcours évident. Écartés : un seul GOAT (classement plat sous le top 5), une note sur 5 (notes tassées, doublon avec les trophées).
> 📌 2026-12-11 — Le vote passe à la manière des Oscars : une catégorie à la fois, peu de miniatures à choisir par catégorie, GOAT à 1 seul choix ; une tier list en option. Cinq catégories, retenues par Guillaume : 🐐 GOAT, 😂 La plus drôle, 💔 Le plus beau seum, 🎬 Meilleure réf, 🎣 Meilleur titre. Abandonnés, ceux de v2 : le podium 🥇🥈🥉 et les trophées libres — les médailles et les prix se marchaient dessus, et choisir puis passer à la suivante demandait trop de clics. Écartées comme catégories : plus belle image, plus beau souvenir, cringe, visionnaire, meilleure tête. Avant de refaire la maquette publique, Guillaume range lui-même ses miniatures avec l'outil de tri (DS-004, maquettes/racing-club/tri.html).
> 📌 2026-12-11 — Images des maquettes allégées avant le premier envoi sur GitHub, choisi par Guillaume : les 92 miniatures passent en WebP (qualité 80, même taille, 127 Mo → 11,6 Mo, 126 Ko en moyenne) et seuls les WebP sont rangés ; les trois commits du lot ont été refaits pour qu'aucun PNG ne parte sur le dépôt public. Les PNG d'origine restent sur le disque, ignorés par git (.gitignore : maquettes/**/*.png), et l'ancienne version est gardée en local sur la branche sauvegarde/miniatures-png, jamais envoyée. Écartés : envoyer les PNG tels quels (contraire à la décision précédente, irréversible), envoyer le code sans les images.
> 📌 2026-12-11 — Les maquettes peuvent être en ligne, choisi par Guillaume : intégrer la PR du lot les publie sur dartois.studio/maquettes/racing-club/ (images en WebP). Remplace le « restent hors du site en ligne » de la décision sur les images PNG. Les fichiers d'essai de maquettes/ (JSON et paquet zip de l'outil de tri) restent sur le disque, ignorés par git : Guillaume n'a pas fini de s'en servir.
> 📌 2026-12-11 — Brainstorming DS-001/DS-002, choisi par Guillaume : le vote public se fait par « nominés », à la manière des Oscars — un écran par catégorie, l'auditeur choisit 1 miniature parmi les nominés de la catégorie, puis passe à la suivante ; à la fin, ses gagnants de chaque catégorie s'affrontent en finale et il en garde un seul, son GOAT. La hiérarchie (DS-002) en découle : un gagnant par catégorie, un seul GOAT au-dessus. Une miniature peut être nominée dans plusieurs catégories (sinon une miniature forte à la fois en image et en titre serait éliminée de l'une des deux). Écartés : toutes les miniatures en concurrence dans chaque catégorie (36 à départager à chaque fois), la tier list seule, un GOAT choisi parmi les 36.
- DS-001 · P2 · **En cours** · _Idée_ — Repenser les catégories de trophées · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Facile** · Conseillé **Haiku 4.5**
- DS-002 · P2 · **En cours** · _UI & UX_ — Hiérarchie entre miniatures : les trophées libres les mettent toutes à égalité · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Moyen** · Conseillé **Sonnet 5.5**
- DS-003 · P2 · **En cours** · _Bug_ — Pop-up « Tes Racing Awards » : bande d'adresse coupée en bas de la story · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Facile** · Conseillé **Haiku 4.5**
- DS-004 · P2 · **En cours** · _Feature_ — Outil de tri des miniatures (back-office) : grille, catégories, rangement · Codé avec **Claude Code** · Modèle **Opus 5.5** · Difficulté **Moyen** · Conseillé **Sonnet 5.5**

## Détail par statut

### En cours (4)

#### DS-001 · Idée · P2 · Maquettes
**Repenser les catégories de trophées**

GOAT et « la plus belle » se recoupent ; « meilleure réf » entrerait en collision avec « meilleur titre ». Trouver 3 ou 4 catégories nettement distinctes. Maquetté le 11/12 dans v2.html, à faire valider par Guillaume : 3 trophées, un par élément de la miniature (🎨 La plus belle image, 🎣 Le meilleur titre, ❤️ Le plus beau souvenir) ; boutons, Racing Awards, classements et story passés à 3. Le 11/12, Guillaume ne tranche pas encore la clôture (ni Fait ni Parké) : il veut refaire un brainstorming pour trouver la meilleure version. Brainstorming du 11/12 : principe des nominés retenu (voir décisions). Reste ouvert : quelles catégories — Guillaume en veut moins que les 7 de son tri (Coupe de France, seum, réf, titre, belle image, (Pas) Visionnaire, détournement), sans trancher le nombre (pistes : 3, 4 ou 5). Le choix des catégories et des nominés reviendrait sans doute à la rédaction du podcast, avec l'outil de tri (une miniature dans plusieurs catégories possible ; « Créer le paquet » pour le leur envoyer).

<sub>créé le 2026-12-11T10:49:15.757Z · maj 2026-12-11T16:22:30.315Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Facile · Conseillé Haiku 4.5</sub>

#### DS-002 · UI & UX · P2 · Maquettes
**Hiérarchie entre miniatures : les trophées libres les mettent toutes à égalité**

Guillaume juge que certaines sont meilleures que d'autres. Pistes : GOAT rare (un seul ou quelques-uns par votant), note, ou tier list. Maquetté le 11/12 dans v2.html, à faire valider par Guillaume : ligne « Sur ton podium ? » 🥇🥈🥉 sous les trophées (3 médailles pour toute la collection, une par miniature, une médaille redonnée change de miniature), « Classement général » en points podium ouvert par défaut dans les Racing Awards et dans la fiche, story « Mon podium » ; tier list S/A/B/C en option (bouton sous la frise, toucher puis ranger, ou glisser), sans effet sur le classement. Le 11/12, Guillaume ne tranche pas encore la clôture (ni Fait ni Parké) : il veut refaire un brainstorming pour trouver la meilleure version. Brainstorming du 11/12 : réglé par le principe des nominés — un gagnant par catégorie, puis une finale entre les gagnants de l'auditeur pour son GOAT (voir décisions). Le podium 🥇🥈🥉 et la tier list de v2 ne sont pas repris.

<sub>créé le 2026-12-11T10:49:15.939Z · maj 2026-12-11T16:22:30.315Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Moyen · Conseillé Sonnet 5.5</sub>

#### DS-003 · Bug · P2 · Maquettes
**Pop-up « Tes Racing Awards » : bande d'adresse coupée en bas de la story**

Capture de Guillaume : la story (9:16) est plus haute que la fenêtre, la bande jaune dartois.studio/racing-club est cachée en bas. Corrigé le 11/12 dans v2.html, à faire valider par Guillaume : le contenu (517 px) dépassait la story (498 px) ; grille des trophées ramenée à 80 % de la largeur, tailles internes en cqw pour que la story se réduise d'un bloc, hauteur limitée à la fenêtre. Vérifié à 1024×768, 1280×520 et 375×667, avec et sans trophées. Validé par Guillaume le 11/12.

<sub>créé le 2026-12-11T10:49:16.101Z · maj 2026-12-11T12:30:00.000Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Facile · Conseillé Haiku 4.5</sub>

#### DS-004 · Feature · P2 · Maquettes
**Outil de tri des miniatures (back-office) : grille, catégories, rangement**

Avant de refaire la maquette publique en vote « à la Oscars », Guillaume veut voir toutes ses miniatures et les ranger lui-même dans des catégories qu'il crée. Fait le 11/12 : maquettes/racing-club/tri.html, un seul fichier. Grande grille (format YouTube ou carré, taille réglable, clic = agrandir), catégories à créer, renommer, réordonner, supprimer (emoji + nom + maximum facultatif ; GOAT = 1, une autre miniature remplace la précédente). On choisit une catégorie (ou touche 1 à 9) puis on clique les miniatures ; glisser-déposer possible ; une miniature peut être dans plusieurs catégories. Enregistrement automatique dans le navigateur, export et import JSON. Liste des fichiers écrite dans la page (commentaire en tête pour la régénérer). Vérifié dans le navigateur le 11/12 : création, rangement, maximum, rechargement, renommage, suppression + Annuler, agrandissement + clavier, glisser-déposer, export puis import. Essayé par Guillaume le 11/12 : il manquait l'écriture automatique dans un fichier. Ajoutée le 11/12 : bouton « 🔄 Écriture auto » (Chrome et Edge seulement, caché ailleurs) ; on choisit le fichier une fois (ou celui de « Enregistrer »), puis chaque changement y est réécrit une demi-seconde après le dernier geste ; clic pour arrêter ; après fermeture, le navigateur peut redemander l'autorisation (bouton « ⏸ Auto en pause », un clic la redonne) ; fichier déplacé ou supprimé : bouton rouge pour en choisir un autre. Vérifié avec un fichier simulé (le navigateur de Claude ne sait pas écrire de fichier) : allumage, plusieurs changements = une écriture, pause puis reprise, fichier perdu puis reprise, arrêt ; lisible en clair et en sombre. Demandé ensuite par Guillaume (il avait créé une catégorie « Pas classé », pas pratique) : la vue « Par catégorie » montre en bas une section « 📥 Pas encore rangées » ; on en glisse une miniature vers une catégorie pour la ranger, une miniature glissée dedans sort de sa catégorie, clic = agrandir en feuilletant ces seules miniatures, « Voir dans la grille » ouvre le filtre correspondant. Vérifié dans le navigateur avec un tri modifié puis remis à l'identique. Refait le 11/12 à la demande de Guillaume, en deux colonnes sans onglets : miniatures à gauche, catégories à droite (la plus large, 36 % / 64 % au départ) ; la séparation se glisse pour changer la répartition (gardée, double-clic = réglage de départ), une taille réglable par colonne. Tout se range en glissant, plus de catégorie à choisir avant : de gauche vers une catégorie = ajouter (elle reste à gauche, plusieurs catégories possibles) ; dans une catégorie = changer sa place ; vers une autre catégorie = déplacer ; vers la gauche = retirer ; clic = agrandir ; Annuler sur chaque retrait ou déplacement. « Pas encore rangées » devient un filtre de la colonne de gauche. Vérifié dans le navigateur avec le tri de Guillaume : ajout, remplacement du GOAT, place visée, déplacement, retrait, réordonner, déjà dedans, catégorie pleine refusée, ordre des catégories, Annuler, séparation glissée à la souris, glisser réel à la souris, clair et sombre. Validé par Guillaume le 11/12.

<sub>créé le 2026-12-11T13:55:00.299Z · maj 2026-12-11T16:17:15.709Z · Codé avec Claude Code · Modèle Opus 5.5 · Difficulté Moyen · Conseillé Sonnet 5.5</sub>
