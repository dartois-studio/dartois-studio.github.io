# L-racing-club-podcast · Racing Club Podcast — vrai code

_dartois-studio — page de lot dérivée de `suivi.json` le 11/12/2026 22:46. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · branche `lot/racing-club-podcast` · 2 ticket(s) ouvert(s) · 69 % fait (9/13 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-11)

- **Arrêt** — DS-008 et DS-009 faits le 11/12, rangés sur lot/racing-club-podcast (7149930, b6a1a23), huit commits non envoyés. Back-office = programme à part worker/src/admin.js + admin.html (wrangler.admin.toml, même base), essayé en local seulement (npm run admin:dev, port 8788) : ni déployé ni derrière Access. Le programme des votes en ligne n'a pas encore la règle d'égalité de DS-008.
- **Reste** — 1) DS-010 : gérer les miniatures dans le back-office (ajouter, retirer, numéro et lien d'épisode) ; premier geste : décider avec Guillaume où ranger les images ajoutées (le site est statique), puis les routes miniatures dans src/admin.js. 2) DS-011 : mentions de maquette, adresses localhost de ORIGINES en ligne, essai sur téléphone. 3) Mise en ligne avec Guillaume : redéployer les votes, déployer le back-office, régler Access (étapes dans wrangler.admin.toml). 4) Adresse dartois.studio/api/… seulement si le site passe par le relais Cloudflare.

## But

Faire de dartois.studio/racing-club-podcast/ une vraie page, à partir de la maquette retenue (lot Miniatures Racing Club) : votes réels des auditeurs — duels de la journée, podium, prix —, classement du championnat et Racing Awards calculés sur les votes de tous, miniatures et liens d'épisodes réels, plus de « résultats factices ». Le site est statique (GitHub Pages) : où garder les votes de tous les auditeurs est la première décision du lot. Le lot se clôt quand la page en ligne enregistre et affiche les vrais votes.

## Tickets ouverts (2)

- DS-010 · P2 · En cours · L-racing-club-podcast — Back-office : gérer les miniatures et les liens d'épisodes du site

  Demandé par Guillaume le 11/12 : dans le back-office, choisir les miniatures incluses dans le site, ajouter celle de la semaine, avec son numéro d'épisode et le lien vers l'épisode, en retirer une. Remplace la liste écrite en dur dans la maquette. Images allégées (WebP), comme décidé au lot Miniatures Racing Club.

- DS-011 · P2 · À faire · L-racing-club-podcast — Finitions : retirer les mentions de maquette, limiter les votes abusifs

  Retirer de la page les mentions de maquette (« résultats factices », « votes factices », « maquette v3 »), limiter les votes abusifs côté stockage (nombre de votes par identifiant et par période), vérifier la page en ligne sur ordinateur et téléphone.


## Livrés (5)

- DS-005 · Fait — Choisir où garder les votes et le brancher à la page
- DS-006 · Fait — Demander un nom avant de voter, sans inscription
- DS-007 · Fait — Enregistrer les votes : duels, podium, prix
- DS-008 · Fait — Calculer et afficher le vrai classement et les vrais Racing Awards
- DS-009 · Fait — Back-office : voir qui a voté, supprimer spams et doublons

## Décisions (5)

- 📌 2026-12-11 — Découpage du lot validé par Guillaume : DS-005 à DS-011, une seule PR. Ajouts de Guillaume : un back-office réservé pour voir qui a voté, supprimer spams et doublons (DS-009) et gérer les miniatures du site (DS-010, remplace « mettre les vraies miniatures et liens d'épisodes »).
- 📌 2026-12-11 — Pas d'inscription, choisi par Guillaume : un nom est demandé avant de voter (DS-006), sans compte, mot de passe ni e-mail. Le navigateur garde le pseudo et un identifiant tiré au sort ; rien ne prouve qui vote, un autre navigateur ou une fenêtre privée repart de zéro — le back-office (DS-009) nettoie les doublons.
- 📌 2026-12-11 — Les votes sont gardés sur Cloudflare (Workers + base D1), choisi par Guillaume, qui a déjà un compte Cloudflare (DS-005) : chaque vote passe par un petit programme en ligne qui vérifie et limite (meilleure protection contre le spam sans inscription), pas de mise en pause, 100 000 lignes écrites gratuites par jour, soit environ 800 visites complètes (mesuré le 11/12 sur la base d'essai : un duel écrit 5 lignes, index compris, une visite complète environ 125 ; l'estimation de départ, 4 000 visites, oubliait les index) ; au-delà, l'offre payante de Cloudflare. Accès réservé au back-office par code reçu par e-mail (Cloudflare Access). Écartés : Supabase (mis en pause après 7 jours sans activité, gênant pour un vote ponctuel), Firebase (20 000 enregistrements par jour, trop juste le jour d'un épisode).
- 📌 2026-12-11 — Le back-office est un programme à part du programme des votes (racing-club-admin, même base D1, DS-009) : Cloudflare Access se pose alors devant toute son adresse workers.dev, sans jamais toucher la page publique ni /api/etat. Le programme vérifie en plus lui-même le jeton signé par Access et refuse tout tant qu'Access n'est pas réglé (ACCESS_EQUIPE, ACCESS_AUD dans wrangler.admin.toml). Choix technique de Claude, dans le cadre de la décision « code reçu par e-mail (Cloudflare Access) ».
- 📌 2026-12-11 — Les images des miniatures sont rangées dans la base des votes (D1), choisi par Guillaume (DS-010) : le back-office les y envoie, le programme des votes les sert à la page (adresse /img/…, gardée par le navigateur). Rien de nouveau à ouvrir chez Cloudflare ; chaque image affichée compte dans les 100 000 demandes gratuites par jour du programme (environ 2 500 visites, au-dessus des ~800 permises par les votes). Les 36 images actuelles y sont copiées une fois, par l'import groupé du back-office (une instruction SQL est limitée à 100 Ko, trop peu pour une image). Écartés : Cloudflare R2 (activation avec moyen de paiement), envoi au dépôt GitHub (clé d'écriture sur tout le site confiée au back-office), images à la main (Guillaume ne peut pas ajouter seul).
