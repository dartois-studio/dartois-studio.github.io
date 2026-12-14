# L-racing-club-emission-42 · Racing Club — émission 42 dans la rétro

_dartois-studio — page de lot dérivée de `suivi.json` le 15/12/2026 00:12. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Mergé — à déployer · Facile · branche `lot/racing-club-emission-42` · 0 ticket(s) ouvert(s) · 100 % fait (1/1 points)_

Parcours : ~~Modifié~~ → ~~Rangé (commit)~~ → ~~Envoyé (push)~~ → ~~Proposé (PR)~~ → **[ Intégré (merge) ]** → Déployé (déploiement) → Terminé

## Reprise (2026-12-15)

- **Arrêt** — Code prêt sur la branche, essayé à 390 px (décembre : 3 affiches, l'Ép. 42 en dernier, 48 cartes). Programme des votes et back-office non déployés ; npm run essai et retro:essai non lancés.
- **Reste** — PR à ouvrir et à merger ; déployer racing-club-votes et racing-club-admin, puis la page ; essai d'un ♥ sur l'Ép. 42 ; passage à Déployé. Numéro de PR à renseigner (pr, prUrl).

## But

Ajouter l'Ép. 42 (Nice, « Sang froid ! », 14/12/2026) à la rétro : page, images, programme des votes et back-office. Le lot se clôt quand le programme des votes, le back-office et la page sont en ligne.

## Tickets ouverts (0)

_Aucun._

## Livrés (1)

- DS-023 · Fait — Racing Club : ajouter l'émission 42 (Nice, « Sang froid ! ») à la rétro

## Décisions (2)

- 📌 2026-12-15 — Ép. 42 ajoutée avec 48 émissions au total (42 épisodes et 6 débriefs de Ligue des champions). Les profils de votants (Le Sniper, Le Kop, Le Sans-filtre, Le Grand chelem) suivent le total (NB_EMISSIONS) au lieu d'un 47 écrit en dur. Date du match de Nice (13/12) approchée, score pris dans le titre de la vidéo ; vues relevées sur la page YouTube le 15/12 (446, quelques heures après la mise en ligne).
- 📌 2026-12-15 — Déploiement : le programme des votes et le back-office avant la page, car la liste des affiches acceptées (AFFICHES, worker/src/retro.js) est vérifiée côté programme. Aucune migration : la liste n'est pas dans la base.
