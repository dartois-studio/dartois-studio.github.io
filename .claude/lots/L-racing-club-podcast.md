# L-racing-club-podcast · Racing Club Podcast — vrai code

_dartois-studio — page de lot dérivée de `suivi.json` le 11/12/2026 22:03. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · branche `lot/racing-club-podcast` · 4 ticket(s) ouvert(s) · 38 % fait (5/13 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-11)

- **Arrêt** — DS-005 à DS-007 faits le 11/12, rangés sur lot/racing-club-podcast (b96a8b3, 7d33cc7, 4c59993), six commits non envoyés : racing-club-podcast/index.html lit /api/etat en ligne, demande un pseudo au premier vote, envoie duels, podium et prix au programme. Essayé contre le programme local (?api=), base en ligne toujours vide.
- **Reste** — 1) DS-008 : Racing Awards du public depuis etat.awards (encore factices : PUBLIC et TRI dans index.html), classement et leader lisibles tant qu'il y a peu de votes. 2) DS-009 et DS-010 (back-office, Cloudflare Access). 3) DS-011 : mentions de maquette, adresses localhost de ORIGINES en ligne, essai sur téléphone (le rappel du pseudo ajoute une ligne). 4) Adresse dartois.studio/api/… seulement si Guillaume fait passer le site par le relais Cloudflare (sinon garder workers.dev).

## But

Faire de dartois.studio/racing-club-podcast/ une vraie page, à partir de la maquette retenue (lot Miniatures Racing Club) : votes réels des auditeurs — duels de la journée, podium, prix —, classement du championnat et Racing Awards calculés sur les votes de tous, miniatures et liens d'épisodes réels, plus de « résultats factices ». Le site est statique (GitHub Pages) : où garder les votes de tous les auditeurs est la première décision du lot. Le lot se clôt quand la page en ligne enregistre et affiche les vrais votes.

## Tickets ouverts (4)

- DS-008 · P2 · À faire · L-racing-club-podcast — Calculer et afficher le vrai classement et les vrais Racing Awards

  Remplacer les résultats factices de la maquette : classement du championnat (J, V, N, D, %, Pts ; victoire 3, nul 1, exploit +1), leader puis GOAT en fin de saison, Racing Awards (prix de tous les auditeurs additionnés), tout calculé sur les vrais votes, sans compter ceux supprimés dans le back-office.

- DS-009 · P2 · À faire · L-racing-club-podcast — Back-office : voir qui a voté, supprimer spams et doublons

  Demandé par Guillaume le 11/12 : une page réservée (Guillaume seul y accède) pour voir qui a voté — pseudo, date, votes — et supprimer les spams et les doublons. Une suppression retire ces votes du classement et des Racing Awards.

- DS-010 · P2 · À faire · L-racing-club-podcast — Back-office : gérer les miniatures et les liens d'épisodes du site

  Demandé par Guillaume le 11/12 : dans le back-office, choisir les miniatures incluses dans le site, ajouter celle de la semaine, avec son numéro d'épisode et le lien vers l'épisode, en retirer une. Remplace la liste écrite en dur dans la maquette. Images allégées (WebP), comme décidé au lot Miniatures Racing Club.

- DS-011 · P2 · À faire · L-racing-club-podcast — Finitions : retirer les mentions de maquette, limiter les votes abusifs

  Retirer de la page les mentions de maquette (« résultats factices », « votes factices », « maquette v3 »), limiter les votes abusifs côté stockage (nombre de votes par identifiant et par période), vérifier la page en ligne sur ordinateur et téléphone.


## Livrés (3)

- DS-005 · Fait — Choisir où garder les votes et le brancher à la page
- DS-006 · Fait — Demander un nom avant de voter, sans inscription
- DS-007 · Fait — Enregistrer les votes : duels, podium, prix

## Décisions (3)

- 📌 2026-12-11 — Découpage du lot validé par Guillaume : DS-005 à DS-011, une seule PR. Ajouts de Guillaume : un back-office réservé pour voir qui a voté, supprimer spams et doublons (DS-009) et gérer les miniatures du site (DS-010, remplace « mettre les vraies miniatures et liens d'épisodes »).
- 📌 2026-12-11 — Pas d'inscription, choisi par Guillaume : un nom est demandé avant de voter (DS-006), sans compte, mot de passe ni e-mail. Le navigateur garde le pseudo et un identifiant tiré au sort ; rien ne prouve qui vote, un autre navigateur ou une fenêtre privée repart de zéro — le back-office (DS-009) nettoie les doublons.
- 📌 2026-12-11 — Les votes sont gardés sur Cloudflare (Workers + base D1), choisi par Guillaume, qui a déjà un compte Cloudflare (DS-005) : chaque vote passe par un petit programme en ligne qui vérifie et limite (meilleure protection contre le spam sans inscription), pas de mise en pause, 100 000 lignes écrites gratuites par jour, soit environ 800 visites complètes (mesuré le 11/12 sur la base d'essai : un duel écrit 5 lignes, index compris, une visite complète environ 125 ; l'estimation de départ, 4 000 visites, oubliait les index) ; au-delà, l'offre payante de Cloudflare. Accès réservé au back-office par code reçu par e-mail (Cloudflare Access). Écartés : Supabase (mis en pause après 7 jours sans activité, gênant pour un vote ponctuel), Firebase (20 000 enregistrements par jour, trop juste le jour d'un épisode).
