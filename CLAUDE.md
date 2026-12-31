# dartois-studio — instructions Claude Code

## Ordre de lecture

| Tâche | Fichiers à lire |
|---|---|
| Reprendre le travail | `.claude/suivi-actif.md` — **rien d'autre** |
| Écrire dans le suivi | `.claude/suivi.json`, par Edit ciblé |
| Écrire le point d'arrêt de la séance | `/fin-de-seance` — jamais par Edit |
| Ouvrir le suivi dans le navigateur | `.claude/suivi-projet.html` — **jamais à charger en séance** |

> Ce fichier est né avec le suivi, le 11/12/2026. Il ne porte que le
> minimum que le socle demande — un ordre de lecture et le bloc ci-dessous. Ce que fait l'app,
> où vit son code et comment la lancer restent à écrire : cette table est faite pour s'allonger.

## Maquettes — essayer `maquettes/racing-club/tri.html`

- Le tri vit dans le navigateur (localStorage), **séparément pour chaque adresse** : sur un serveur
  d'essai, la page démarre vide. Recharger le tri de Guillaume avec « Importer » (son export JSON est
  dans `maquettes/`, ignoré par git), et le lui dire.
- L'écriture dans un fichier (« Enregistrer », « Écriture auto ») passe par `showSaveFilePicker`, absent
  du navigateur intégré de Claude : là, les boutons sont cachés. Tester la logique avec un faux fichier
  (objet à `queryPermission`, `requestPermission`, `createWritable`), puis faire essayer Guillaume dans
  Chrome ou Edge.
- Le plein écran (`requestFullscreen`, maquette `retro-2026/coeurs.html`) ne s'obtient pas dans le navigateur
  intégré de Claude : la demande part et reste en attente, sans erreur (relevé le 13/12/2026). Vérifier que le clic
  la déclenche, puis faire essayer Guillaume dans Chrome ou Edge.

## Essayer le site `racing-club/` sans écrire de vote en ligne

- Depuis DS-019 (14/12/2026), `racing-club/` n'est plus que la rétro : les ♥ sont le seul vote, les duels, le
  classement et les Racing Awards sont supprimés (leurs votes restent en base, jamais affichés). Les écrans :
  `#2026`, `#janvier`… `#decembre`, `#galerie` (ordinateur seulement), `#elue`, `#merci`, `#la-suite` ; les anciennes adresses `#duels`,
  `#classement`, `#awards` mènent à `#2026`. `racing-club-podcast/` et `racing-club/2026/` ne sont plus que des
  renvois.
- Depuis DS-030 (23/12/2026), la page est un défilement continu (GSAP et Lenis servis depuis `racing-club/lib/`), avec deux
  moteurs : sur ordinateur, le défilement pilote l'animation (`MISE`) ; au téléphone, un geste = un écran et l'animation
  se joue seule (`.tel`, `MISE_TEL`). Un changement de mise en scène se vérifie dans les deux, et sans mouvement (`.plat`).
- Les émissions sont dans `racing-club/2026/donnees.js`, plus dans la page. Une affiche ajoutée va aussi dans `AFFICHES` de
  `worker/src/retro.js` : sinon ses ♥ sont refusés.
- Le navigateur intégré de Claude garde un pointeur de souris : le téléphone couché n'y passe pas en `.tel` (relevé le
  22/12/2026). L'essayer sur une copie de la page sans `(pointer: coarse)`, puis faire essayer Guillaume.
- Pour voir le résultat révélé (Top 10, couronnes, ex aequo) sans cliquer 47 cœurs : poser des cœurs par
  `POST /api/coeur` avec plusieurs votants, puis « Clore le vote » et « Révéler au public » dans le back-office local (écran « Classement ») ;
  « Rouvrir le vote » ensuite.
- Le vote a trois états (DS-044, réglage `retro_revelation`) : ouvert (`non`), clos (`clos` : cœurs refusés, totaux cachés),
  révélé (`oui`). Un changement de la page publique se vérifie dans les trois. Dans le navigateur intégré de Claude, un
  panneau masqué ne confirme un dialogue du back-office qu'à la capture d'écran suivante : en prendre une après le clic.

- La page parle au programme des votes en ligne (base D1 réelle) : un clic de vote y écrit vraiment.
  Pour essayer, lancer le programme sur l'ordinateur (`worker/` : `npm run base:locale`, puis
  `npm run dev`, port 8787), servir le dépôt sur `http://localhost:8080` (adresse autorisée par
  `ORIGINES` de `worker/.dev.vars` seulement, pas en ligne — sur un nouvel ordinateur, recopier la
  ligne donnée en commentaire dans `worker/wrangler.toml`, et ajouter `SEL=` suivi d'une valeur au hasard :
  le secret local, jamais envoyé sur GitHub, dépôt public), puis ouvrir `racing-club/?api=http://127.0.0.1:8787` — le paramètre `api`
  n'est lu que sur localhost.
- Après un ♥, la page demande le prénom (e-mail et pseudo facultatifs) : `POST /api/profil`, table `retro_profils`, lu au
  back-office seulement. Pour revoir la fenêtre, effacer la clé `racing-club-retro-profil`.
- Le navigateur garde son votant et ses cœurs (`localStorage`, clés `racing-club-*`) : les effacer pour
  revoter en nouveau votant.
- Le back-office (DS-009) est un second programme sur la même base : `npm run admin:dev` dans `worker/`
  (port 8788), puis `http://127.0.0.1:8788/`, mot de passe local `essai-local-du-back-office`. En ligne,
  le mot de passe est le secret `MOT_DE_PASSE`, posé par Guillaume seul : ne jamais le demander.
  Écrans : `#classement` (accueil), `#votants`, `#visuels` ; « Présenter » ouvre le classement en plein écran (à essayer
  par Guillaume dans Chrome ou Edge). Titres et matchs viennent de `racing-club/2026/donnees.js`, embarqué au déploiement :
  une émission ajoutée demande de redéployer le back-office. Son écran Votants montre les votants des ♥ (retirer, bloquer, nouveaux votants par jour).
  Vérifications : `npm run essai`, `npm run retro:essai`, `npm run admin:essai` (les deux programmes lancés ;
  elles vident les cœurs de la base d'essai locale), `npm run connexion:essai`.
- Arrêter la tâche de fond qui a lancé `npm run dev` ne tue pas wrangler : son `node.exe` (wrangler
  `cli.js dev`) et l'enfant `workerd.exe` gardent le port (8787, 8788). Relevé le 12/12/2026 : arrêter
  le `node.exe` parent par son numéro, puis vérifier le port, avant de relancer ou d'appliquer une
  migration locale.
- Adresse d'essai de la rétro : `http://localhost:8080/racing-club/?api=http://127.0.0.1:8787#2026`. Ses cœurs
  se lisent et se révèlent dans le back-office local, écran « Classement ». Ce navigateur garde ses cœurs
  (`racing-club-retro-coeurs`) et son votant (`racing-club-retro-votant`).
- Sans `?api=`, une page servie sur `http://localhost:8080` parle au programme des votes en ligne, qui la
  refuse (CORS, relevé le 13/12/2026 sur la rétro) : rien ne s'y écrit, et les erreurs CORS de la console
  sont attendues. Pour essayer les cœurs, passer par le programme local ci-dessus.
- Lancer `npm run dev` et `npm run admin:dev` l'un **après** l'autre, jamais ensemble : la base locale
  se bloque (SQLITE_BUSY), le programme des votes s'arrête et le back-office se fige (relevé le 12/12/2026).

## Suivi projet (tickets & roadmap)

<!-- suiviRegles:debut — bloc posé par tools/propager-suivi.js, ne pas éditer ici -->
Le suivi vit dans `.claude`. **Avant d'écrire dans le suivi, lire `.claude/regles-suivi.md`** : format de
`suivi.json`, statuts, lots, clôture. C'est une copie identique dans tous les dépôts, posée par l'Atelier.

- **Reprendre** : « regarde le suivi » → `.claude/suivi-actif.md`, puis la page du lot visé,
  `.claude/lots/<ID>.md` — rien d'autre. Ne jamais lire `suivi.md` (dérivé complet) ni
  `suivi-projet.html` (trop gros) par défaut.
- **Écrire** : seulement dans `.claude/suivi.json`, puis régénérer les dérivés :
  `powershell -ExecutionPolicy Bypass -File .claude\generate-suivi.ps1`.
- **Avant `Fait`** : `codedWith`, `model` et `difficulty` sont obligatoires sur chaque ticket.
- **Ici** : tickets `DS-001`, `DS-002`… ; le dernier commit de la PR d'un lot le passe à `Mergé — à déployer` ; Guillaume le marque `Déployé` après l'opération.
<!-- suiviRegles:fin -->

<!-- granularitePR:debut — paragraphe posé par tools/propager-suivi.js, ne pas éditer ici -->
**Granularité des PR** : `granularitePR` = `lot` (déclarée dans le CONFIG de `.claude/suivi-projet.html`).
Une PR par lot, clôture comprise : son dernier commit passe les tickets à `Fait` et le lot à son étape
d'après merge — pas de PR de solde. Le suivi voyage dans la PR du lot, jamais dans une PR « Suivi : … » à
part ; une correction après test est un commit de plus sur la PR ouverte.
<!-- granularitePR:fin -->

<!-- seancesParalleles:debut — paragraphe posé par tools/propager-suivi.js, ne pas éditer ici -->
**Séances parallèles** : une séance = un dépôt = une branche, avec un worktree par séance quand le dépôt en
prévoit. Deux séances dans le MÊME dépôt se gênent. On ne propage
(`propager-suivi.js --appliquer`) que si aucune autre séance n'est ouverte sur le dépôt cible.
<!-- seancesParalleles:fin -->
