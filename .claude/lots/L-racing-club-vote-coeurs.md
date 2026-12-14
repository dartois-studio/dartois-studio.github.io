# L-racing-club-vote-coeurs · Racing Club — ouvrir le vote des cœurs

_dartois-studio — page de lot dérivée de `suivi.json` le 14/12/2026 08:43. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Planifié · Difficile · branche `lot/racing-club-vote-coeurs` · 2 ticket(s) ouvert(s) · 0 % fait (0/4 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-14)

- **Arrêt** — Lot créé le 14/12/2026 : DS-019 (site prêt à ouvrir) et DS-020 (outil de visuels) inscrits, branche lot/racing-club-vote-coeurs (renommée depuis lot/racing-club-tournoi-perso), rangée en local (8b1e6ad), pas envoyée. L-racing-club-tournoi-perso et DS-018 à la corbeille. Rien du site, de worker/ ni du back-office n'est touché.
- **Reste** — 1) Faire trancher les 4 points « À TRANCHER » du lot : onglet Miniatures, ex aequo du coup de cœur du mois, textes des étiquettes (en texte d'abord), cadre des visuels. 2) DS-019 : d'abord worker/ (fermer /api/duel, /api/prix, /api/etat ; blocage des votants des ♥ ; compteur par jour), puis le back-office, puis racing-club/index.html ; essai sur un vrai téléphone. 3) DS-020 une fois le cadre donné par Guillaume.

## But

Préparer dartois.studio/racing-club/ à l'ouverture du vote : les ♥ de la rétro deviennent le seul vote (duels et classement des duels supprimés), l'écran de fin récompense le votant (confirmation, étiquette selon le nombre de ♥, appel adapté), le Top 10 se dévoile après la révélation, et le back-office sait voir et bloquer les votants des ♥, compter les votants par jour et fabriquer les visuels à poster. Le lot se clôt quand ce site est en ligne, vérifié sur un vrai téléphone.

## Tickets ouverts (2)

- DS-019 · P1 · À faire · L-racing-club-vote-coeurs — Racing Club : le site prêt à ouvrir le vote des cœurs (duels retirés, écran de fin qui récompense, Top 10, votants des ♥ blocables)

  Préparer racing-club/ à l'ouverture du vote : les ♥ de la rétro deviennent le seul vote, l'écran de fin récompense, le Top 10 se dévoile après la révélation. Inventaire du 14/12/2026, lu dans le code (décisions du lot L-racing-club-vote-coeurs).
  PAGE (racing-club/index.html) — 1) supprimer le menu Rétro · Duels · Classement (un seul onglet restant : plus de menu) ; 2) supprimer les onglets Duels et Classement et tout le code des duels dans la racine fantôme (podium, prix, Racing Awards, pseudo, image de partage du podium) ; 3) #duels, #classement, #awards et racing-club-podcast/ mènent à la rétro (#2026) ; 4) titre de la page sans « duels et classement » ; 5) premier écran : ajouter « Résultat révélé dans une émission » (sans date) ; 6) les mois, les ♥ et les résultats des matchs sous les affiches (V/N/D) ne changent pas ; 7) écran « L'élue » pendant le vote : « Ton vote est compté » ; 8) étiquette selon le nombre de ♥ (sniper, exigeant, sélectionneur, ton onze, collectif, kop…), textes à écrire avec Guillaume ; 9) appel adapté à l'étiquette (« Faire voter mes potes » ou « Ton top 3 en commentaire » vers la vidéo) ; 10) « La suite » : retirer « Passer aux duels → » ; 11) après la révélation : Top 10 au lieu du podium ; 12) égalité : ex aequo, au lieu des points des duels (better()), y compris pour la couronne « coup de cœur du mois » ; 13) ne plus lire /api/etat au chargement ; 14) adresse mal formée (#%E0%A4%A) : decodeURIComponent protégé ; 15) zones tactiles de la frise à 44 px ; 16) /api/videos : n'accepter que des liens https et échapper titres et vignettes.
  PROGRAMME DES VOTES (worker/) — 17) fermer /api/duel, /api/prix et /api/etat (les anciens votes restent en base, non affichés) ; 18) clôture des ♥ à la révélation : déjà en place, à vérifier ; 19) les votants des ♥ ne peuvent être ni vus ni bloqués (l'onglet Votants ne connaît que les joueurs de duels, retro.js ne vérifie aucun blocage) : ajouter le blocage des votants des ♥.
  BACK-OFFICE — 20) onglet Votants refait pour les votants des ♥ (cœurs par votant, votants par adresse, blocage, suppression) ; 21) compteur de votants par jour (date « cree » de retro_coeurs) ; 22) retirer la bascule « Le site s'ouvre sur les duels » ; 23) onglet Miniatures (ne sert qu'aux duels) : gardé ou retiré, à trancher.
  Vérifications : npm run essai, admin:essai, retro:essai, connexion:essai mis à jour ; page vue sur PC, à 375 px et sur un vrai téléphone.
  Modèle recommandé : Opus 5.5 (changement du programme des votes).

- DS-020 · P2 · À faire · L-racing-club-vote-coeurs — Racing Club : outil de visuels à poster dans le back-office (candidates, Top 3, 5, 10)

  Dans le back-office, un outil qui fabrique les visuels à poster à partir des totaux de ♥ : « les candidates » (sans ordre ni chiffres, pour les posts pendant le vote : mi-parcours, dernière ligne droite), puis Top 3, Top 5, Top 10 (après la révélation). Formats : carré, portrait Instagram 4:5, story 9:16, paysage X/YouTube. Export en image (PNG). Sert aussi à fabriquer l'image d'aperçu du lien (og:image, aujourd'hui une seule affiche, ep33.webp).
  À vérifier : les affiches de la rétro (racing-club/2026/img, servies par GitHub Pages) doivent être lisibles par le canevas du back-office (en-tête CORS) ; les polices du site chargées avant l'export.
  Le cadre et la mise en page viennent de Guillaume (maquette ou consignes) ; si cet outil retarde l'ouverture du vote, il sort dans un lot à part (décision du lot).
  Modèle recommandé : Opus 5.5.


## Décisions (7)

- 📌 2026-12-14 — Né de l'audit critique et du brainstorm du 14/12/2026, qui remplace L-racing-club-tournoi-perso (abandonné, à la corbeille du suivi ; ses décisions y gardent le détail). Retenu : les ♥ seuls ; pas de cases Top 3 ni de Top extensible sur le site (l'envie d'un top 3 se teste en commentaire YouTube) ; pas de classement en direct ; écran de fin avec confirmation, étiquette selon le nombre de ♥ et appel adapté ; révélation « dans une émission », sans date imposée ; dévoilement du Top 10, pas des 47 ; posts de mi-parcours qui montrent les candidates sans leur ordre.
- 📌 2026-12-14 — Écartés : prix spéciaux, multiplex, cartes de profil réservées à certains profils, abonnement YouTube en condition d'un jeu (les règles de YouTube interdisent de récompenser un abonnement). La carte de profil pour tous (un cadre, l'affiche préférée du visiteur dedans) reste une idée pour plus tard. Le concours (tirage au sort) : à voir plus tard, hors de ce lot.
- 📌 2026-12-14 — Découpage : un seul lot, demandé par Guillaume, en deux tickets — le site prêt à ouvrir (page, programme des votes, back-office) et l'outil de visuels du back-office. Si l'outil de visuels retarde l'ouverture du vote, il sort dans un lot à part.
- 📌 2026-12-14 — À TRANCHER avant de construire — 1) l'onglet Miniatures du back-office, qui ne sert qu'aux duels : gardé (pour une saison 2027) ou retiré ; 2) deux affiches ex aequo pour le coup de cœur d'un mois : deux couronnes ou une seule ; 3) les textes des étiquettes et de leurs appels (paliers proposés : 1 sniper, 2-4 exigeant, 5-10 sélectionneur, 11 ton onze, 12-25 collectif, 26-46 kop, 47 clin d'œil), à écrire avec Guillaume en texte d'abord ; 4) le cadre et la mise en page des visuels à poster.
- 📌 2026-12-14 — Trouvé à l'inventaire du 14/12/2026 : les votants des ♥ ne sont ni visibles ni blocables (l'onglet Votants du back-office ne liste que les joueurs de duels, et worker/src/retro.js ne vérifie aucun blocage). L'anti-triche modeste décidé le 14/12 ne couvre donc pas encore les ♥ : c'est dans ce lot.
- 📌 2026-12-14 — Tranché par Guillaume (points « À TRANCHER » 1, 2 et 4) — 1) l'onglet Miniatures du back-office est retiré (son code reste dans l'historique du dépôt, à ressortir pour une saison de duels) ; 2) ex aequo : deux affiches à égalité pour un mois ont chacune la couronne « coup de cœur du mois », et la même règle vaut partout (au Top 10, des ex aequo à la 10e place sont tous montrés) ; 4) visuels à poster : Claude propose une maquette aux couleurs et polices de la rétro, Guillaume la corrige, puis l'outil se construit.
- 📌 2026-12-14 — Point 3, étiquettes de l'écran de fin : ton chambreur retenu, mais avec des phrases explicites qui disent ce que le nombre de ♥ veut dire — une référence seule (« sniper », « kop ») ne se comprend pas hors contexte. Textes en cours d'écriture en chat avec Guillaume ; rien n'entre dans la page avant qu'ils soient arrêtés.
