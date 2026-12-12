# L-racing-club-podcast · Racing Club Podcast — vrai code

_dartois-studio — page de lot dérivée de `suivi.json` le 12/12/2026 12:34. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · branche `lot/racing-club-podcast` · 1 ticket(s) ouvert(s) · 85 % fait (11/13 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-11)

- **Arrêt** — DS-011 en cours, rangé (48fa082, 363a3a0), rien d'envoyé. Plus de mentions de maquette dans racing-club-podcast/index.html ; image de partage fabriquée en canvas (fabriquerImage, dessiner) ; page racing-club/ ; CORS * sur /img (worker/src/images.js) ; images redemandées avec ?partage, bandeau dans la fenêtre ouverte, X : image au presse-papiers sur ordinateur, menu de partage sur téléphone. Correction vérifiée dans le navigateur intégré, pas encore dans Chrome. Essais worker verts (admin 72, votes 51, accès 11).
- **Reste** — 1) Guillaume veut l'image automatiquement dans le post X : lui soumettre la seule voie depuis un ordinateur, une adresse par podium dont l'aperçu de lien (og:image) montre l'image, servie par le programme des votes, images gardées en D1 avec garde-fous anti-spam ; ou garder le presse-papiers (sur téléphone, déjà automatique). 2) Limite des votes par identifiant et période, adresses localhost hors de ORIGINES en ligne, essai sur téléphone. 3) Mise en ligne, étapes de worker/wrangler.admin.toml : redéployer les votes AVANT d'intégrer la page. 4) dartois.studio/api/… seulement si le site passe par le relais Cloudflare.
- **Tenté sans succès** — Joindre l'image par le lien d'ouverture de X (x.com/intent/post) : il ne prend que texte et adresse ; téléchargement puis presse-papiers jugés insuffisants par Guillaume (« sinon ça sert à rien »).

## But

Faire de dartois.studio/racing-club-podcast/ une vraie page, à partir de la maquette retenue (lot Miniatures Racing Club) : votes réels des auditeurs — duels de la journée, podium, prix —, classement du championnat et Racing Awards calculés sur les votes de tous, miniatures et liens d'épisodes réels, plus de « résultats factices ». Le site est statique (GitHub Pages) : où garder les votes de tous les auditeurs est la première décision du lot. Le lot se clôt quand la page en ligne enregistre et affiche les vrais votes.

## Tickets ouverts (1)

- DS-011 · P2 · En cours · L-racing-club-podcast — Finitions : retirer les mentions de maquette, limiter les votes abusifs

  Retirer de la page les mentions de maquette (« résultats factices », « votes factices », « maquette v3 »), limiter les votes abusifs côté stockage (nombre de votes par identifiant et par période), vérifier la page en ligne sur ordinateur et téléphone. Fait le 11/12 : plus aucune mention de maquette dans la page (titre, pied de page, commentaire, toasts « Maquette : ») ; liens réels vers le portfolio et la chaîne YouTube ; « Partager mon podium » fabrique la vraie image (story, post Instagram, post X), la télécharge, la partage depuis le téléphone, ouvre X avec texte et lien, copie le lien ; page racing-club/ qui renvoie à la page du podcast ; images /img servies avec Access-Control-Allow-Origin « * » (programme des votes à redéployer). Corrigé après l'essai de Guillaume le 11/12 : un navigateur qui gardait les images d'avant l'autorisation refusait de fabriquer l'image (elles sont redemandées avec « ?partage ») ; les messages passent au-dessus du flou de la fenêtre ouverte ; sur ordinateur, « Publier sur X » met l'image dans le presse-papiers avant d'ouvrir X (à coller), sur téléphone il passe par le menu de partage. Ajouté le 12/12, choisi par Guillaume : un bandeau « Dernier épisode » sous l'en-tête (miniature au plus grand numéro, titre, « ▶ Regarder »), tout entier en lien vers l'épisode, ou vers les vidéos de la chaîne tant que le back-office n'a pas son lien ; sur téléphone, le bouton devient un ▶ rond. Reste : limite des votes par identifiant et période, adresses localhost de ORIGINES en ligne, essai sur téléphone.


## Livrés (6)

- DS-005 · Fait — Choisir où garder les votes et le brancher à la page
- DS-006 · Fait — Demander un nom avant de voter, sans inscription
- DS-007 · Fait — Enregistrer les votes : duels, podium, prix
- DS-008 · Fait — Calculer et afficher le vrai classement et les vrais Racing Awards
- DS-009 · Fait — Back-office : voir qui a voté, supprimer spams et doublons
- DS-010 · Fait — Back-office : gérer les miniatures et les liens d'épisodes du site

## Décisions (7)

- 📌 2026-12-11 — Découpage du lot validé par Guillaume : DS-005 à DS-011, une seule PR. Ajouts de Guillaume : un back-office réservé pour voir qui a voté, supprimer spams et doublons (DS-009) et gérer les miniatures du site (DS-010, remplace « mettre les vraies miniatures et liens d'épisodes »).
- 📌 2026-12-11 — Pas d'inscription, choisi par Guillaume : un nom est demandé avant de voter (DS-006), sans compte, mot de passe ni e-mail. Le navigateur garde le pseudo et un identifiant tiré au sort ; rien ne prouve qui vote, un autre navigateur ou une fenêtre privée repart de zéro — le back-office (DS-009) nettoie les doublons.
- 📌 2026-12-11 — Les votes sont gardés sur Cloudflare (Workers + base D1), choisi par Guillaume, qui a déjà un compte Cloudflare (DS-005) : chaque vote passe par un petit programme en ligne qui vérifie et limite (meilleure protection contre le spam sans inscription), pas de mise en pause, 100 000 lignes écrites gratuites par jour, soit environ 800 visites complètes (mesuré le 11/12 sur la base d'essai : un duel écrit 5 lignes, index compris, une visite complète environ 125 ; l'estimation de départ, 4 000 visites, oubliait les index) ; au-delà, l'offre payante de Cloudflare. Accès réservé au back-office par code reçu par e-mail (Cloudflare Access). Écartés : Supabase (mis en pause après 7 jours sans activité, gênant pour un vote ponctuel), Firebase (20 000 enregistrements par jour, trop juste le jour d'un épisode).
- 📌 2026-12-11 — Le back-office est un programme à part du programme des votes (racing-club-admin, même base D1, DS-009) : Cloudflare Access se pose alors devant toute son adresse workers.dev, sans jamais toucher la page publique ni /api/etat. Le programme vérifie en plus lui-même le jeton signé par Access et refuse tout tant qu'Access n'est pas réglé (ACCESS_EQUIPE, ACCESS_AUD dans wrangler.admin.toml). Choix technique de Claude, dans le cadre de la décision « code reçu par e-mail (Cloudflare Access) ».
- 📌 2026-12-11 — Les images des miniatures sont rangées dans la base des votes (D1), choisi par Guillaume (DS-010) : le back-office les y envoie, le programme des votes les sert à la page (adresse /img/…, gardée par le navigateur). Rien de nouveau à ouvrir chez Cloudflare ; chaque image affichée compte dans les 100 000 demandes gratuites par jour du programme (environ 2 500 visites, au-dessus des ~800 permises par les votes). Les 36 images actuelles y sont copiées une fois, par l'import groupé du back-office (une instruction SQL est limitée à 100 Ko, trop peu pour une image). Écartés : Cloudflare R2 (activation avec moyen de paiement), envoi au dépôt GitHub (clé d'écriture sur tout le site confiée au back-office), images à la main (Guillaume ne peut pas ajouter seul).
- 📌 2026-12-11 — Finitions de la page, choisies par Guillaume (DS-011) : les boutons « Télécharger l'image » et « Partager depuis mon téléphone » fabriquent la vraie image dans ce lot, plutôt que d'être cachés ; l'adresse courte dartois.studio/racing-club reste imprimée sur les images, une petite page racing-club/ renvoie à racing-club-podcast/ ; « S'abonner » ouvre https://www.youtube.com/@LeRacingClubPodcast avec la fenêtre d'abonnement. L'image est redessinée dans un canvas sans bibliothèque (choix technique de Claude) : un effet ajouté au CSS de l'aperçu est à ajouter aussi à la fonction dessiner().
- 📌 2026-12-12 — Pas d'image automatique dans le post X depuis un ordinateur, choisi par Guillaume (DS-011) : l'adresse par podium avec aperçu de lien (image gardée en D1, garde-fous anti-spam) est jugée trop complexe ; le presse-papiers reste. Le but est d'amener du monde vers les épisodes : un bandeau « Dernier épisode » en haut de la page, seule idée retenue parmi celles proposées (bouton sous chaque miniature, dernier épisode dans le premier duel, phrase après le vote, images de classement à poster, tournoi, cérémonie des Awards…).
