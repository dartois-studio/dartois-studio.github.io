# L-racing-club-podcast · Racing Club Podcast — vrai code

_dartois-studio — page de lot dérivée de `suivi.json` le 12/12/2026 20:42. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Mergé — à déployer · Difficile · branche `lot/racing-club-podcast` · PR #2 (ouverte) · 0 ticket(s) ouvert(s) · 100 % fait (16/16 points)_

Parcours : ~~Modifié~~ → ~~Rangé (commit)~~ → ~~Envoyé (push)~~ → ~~Proposé (PR)~~ → **[ Intégré (merge) ]** → Déployé (déploiement) → Terminé

## Reprise (2026-12-12)

- **Arrêt** — Lot soldé dans la PR #2, feu vert de Guillaume : DS-005 à DS-012 à Fait, lot à Mergé — à déployer. Les 36 miniatures en ligne ont leur lien YouTube (écrits et relus, 36 sur 36). Back-office en ligne : https://racing-club-admin.plaisantguillaume.workers.dev/.
- **Reste** — 1) Guillaume intègre la PR #2 : la page racing-club-podcast/ passe en ligne sur dartois.studio (GitHub Pages). 2) Essai de la page sur téléphone, en ligne : vote, podium, partage, bandeau « Dernier épisode » (doit ouvrir la vidéo de l'épisode 41). 3) Guillaume marque le lot Déployé.
- **Tenté sans succès** — Lire la liste de la chaîne par youtubei/v1/browse depuis Claude : refusé par le mode auto, même après l'accord de Guillaume ; il l'a lancée lui-même dans son terminal.

## But

Faire de dartois.studio/racing-club-podcast/ une vraie page, à partir de la maquette retenue (lot Miniatures Racing Club) : votes réels des auditeurs — duels de la journée, podium, prix —, classement du championnat et Racing Awards calculés sur les votes de tous, miniatures et liens d'épisodes réels, plus de « résultats factices ». Le site est statique (GitHub Pages) : où garder les votes de tous les auditeurs est la première décision du lot. Le lot se clôt quand la page en ligne enregistre et affiche les vrais votes.

## Tickets ouverts (0)

_Aucun._

## Livrés (8)

- DS-005 · Fait — Choisir où garder les votes et le brancher à la page
- DS-006 · Fait — Demander un nom avant de voter, sans inscription
- DS-007 · Fait — Enregistrer les votes : duels, podium, prix
- DS-008 · Fait — Calculer et afficher le vrai classement et les vrais Racing Awards
- DS-009 · Fait — Back-office : voir qui a voté, supprimer spams et doublons
- DS-010 · Fait — Back-office : gérer les miniatures et les liens d'épisodes du site
- DS-011 · Fait — Finitions : retirer les mentions de maquette, limiter les votes abusifs
- DS-012 · Fait — Back-office : supprimer un votant, podium en miniatures, tri, liens YouTube

## Décisions (9)

- 📌 2026-12-11 — Découpage du lot validé par Guillaume : DS-005 à DS-011, une seule PR. Ajouts de Guillaume : un back-office réservé pour voir qui a voté, supprimer spams et doublons (DS-009) et gérer les miniatures du site (DS-010, remplace « mettre les vraies miniatures et liens d'épisodes »).
- 📌 2026-12-11 — Pas d'inscription, choisi par Guillaume : un nom est demandé avant de voter (DS-006), sans compte, mot de passe ni e-mail. Le navigateur garde le pseudo et un identifiant tiré au sort ; rien ne prouve qui vote, un autre navigateur ou une fenêtre privée repart de zéro — le back-office (DS-009) nettoie les doublons.
- 📌 2026-12-11 — Les votes sont gardés sur Cloudflare (Workers + base D1), choisi par Guillaume, qui a déjà un compte Cloudflare (DS-005) : chaque vote passe par un petit programme en ligne qui vérifie et limite (meilleure protection contre le spam sans inscription), pas de mise en pause, 100 000 lignes écrites gratuites par jour, soit environ 800 visites complètes (mesuré le 11/12 sur la base d'essai : un duel écrit 5 lignes, index compris, une visite complète environ 125 ; l'estimation de départ, 4 000 visites, oubliait les index) ; au-delà, l'offre payante de Cloudflare. Accès réservé au back-office par code reçu par e-mail (Cloudflare Access). Écartés : Supabase (mis en pause après 7 jours sans activité, gênant pour un vote ponctuel), Firebase (20 000 enregistrements par jour, trop juste le jour d'un épisode).
- 📌 2026-12-11 — Le back-office est un programme à part du programme des votes (racing-club-admin, même base D1, DS-009) : Cloudflare Access se pose alors devant toute son adresse workers.dev, sans jamais toucher la page publique ni /api/etat. Le programme vérifie en plus lui-même le jeton signé par Access et refuse tout tant qu'Access n'est pas réglé (ACCESS_EQUIPE, ACCESS_AUD dans wrangler.admin.toml). Choix technique de Claude, dans le cadre de la décision « code reçu par e-mail (Cloudflare Access) ».
- 📌 2026-12-11 — Les images des miniatures sont rangées dans la base des votes (D1), choisi par Guillaume (DS-010) : le back-office les y envoie, le programme des votes les sert à la page (adresse /img/…, gardée par le navigateur). Rien de nouveau à ouvrir chez Cloudflare ; chaque image affichée compte dans les 100 000 demandes gratuites par jour du programme (environ 2 500 visites, au-dessus des ~800 permises par les votes). Les 36 images actuelles y sont copiées une fois, par l'import groupé du back-office (une instruction SQL est limitée à 100 Ko, trop peu pour une image). Écartés : Cloudflare R2 (activation avec moyen de paiement), envoi au dépôt GitHub (clé d'écriture sur tout le site confiée au back-office), images à la main (Guillaume ne peut pas ajouter seul).
- 📌 2026-12-11 — Finitions de la page, choisies par Guillaume (DS-011) : les boutons « Télécharger l'image » et « Partager depuis mon téléphone » fabriquent la vraie image dans ce lot, plutôt que d'être cachés ; l'adresse courte dartois.studio/racing-club reste imprimée sur les images, une petite page racing-club/ renvoie à racing-club-podcast/ ; « S'abonner » ouvre https://www.youtube.com/@LeRacingClubPodcast avec la fenêtre d'abonnement. L'image est redessinée dans un canvas sans bibliothèque (choix technique de Claude) : un effet ajouté au CSS de l'aperçu est à ajouter aussi à la fonction dessiner().
- 📌 2026-12-12 — Pas d'image automatique dans le post X depuis un ordinateur, choisi par Guillaume (DS-011) : l'adresse par podium avec aperçu de lien (image gardée en D1, garde-fous anti-spam) est jugée trop complexe ; le presse-papiers reste. Le but est d'amener du monde vers les épisodes : un bandeau « Dernier épisode » en haut de la page, seule idée retenue parmi celles proposées (bouton sous chaque miniature, dernier épisode dans le premier duel, phrase après le vote, images de classement à poster, tournoi, cérémonie des Awards…).
- 📌 2026-12-12 — Le back-office est réservé par un mot de passe, et non plus par Cloudflare Access, choisi par Guillaume (DS-009, remplace « code reçu par e-mail (Cloudflare Access) ») : Zero Trust demande une carte bancaire ou PayPal même dans son offre gratuite à 0 $/mois, comme R2 déjà écarté pour cette raison. Le mot de passe est le secret MOT_DE_PASSE du programme racing-club-admin (16 caractères au moins, sinon tout est refusé), posé par Guillaume seul dans le tableau de bord, jamais écrit dans le dépôt ni confié à Claude ; une connexion tient 30 jours (cookie signé avec le mot de passe : le changer déconnecte tout le monde) ; 10 essais ratés par heure et par adresse, au-delà même le bon mot de passe attend une heure (table essais_connexion, migration 0005). Limite acceptée : moins solide qu'un code reçu par e-mail, quiconque a le mot de passe entre.
- 📌 2026-12-12 — « Supprimer » dans le back-office efface le votant entier, et non plus seulement ses votes, demandé par Guillaume (DS-012) : sa fiche, ses duels, son podium, ses prix ; s'il revient voter, il repart de zéro. Pour l'en empêcher, « Supprimer leurs votes et les bloquer » garde sa fiche, marquée bloquée. Les liens d'épisodes viennent du flux public de la chaîne YouTube (choix technique de Claude, sans clé ni compte) : il ne donne que les 15 dernières vidéos, Shorts compris (écartés), assez pour la miniature de la semaine ; les 36 miniatures de départ se relient une fois, par Claude.
