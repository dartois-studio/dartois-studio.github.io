# L-racing-club-back-office · Racing Club — le back-office refait autour du classement

_dartois-studio — page de lot dérivée de `suivi.json` le 31/12/2026 15:38. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · Difficile · branche `lot/racing-club-back-office` · 3 ticket(s) ouvert(s) · 0 % fait (0/8 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## But

Voir d'un coup d'œil quelles vignettes gagnent, et montrer le classement global en fin d'émission. Le lot se clôt quand le back-office est redéployé.

## Tickets ouverts (3)

- DS-041 · P1 · En cours · L-racing-club-back-office · Difficile (conseillé : Opus 5.5) — Back-office : l'écran Classement, avec les vignettes

  Accueil du back-office : podium en grand, les 50 affiches classées (vignette, titre, match, ♥, part des votants, ex aequo), coup de cœur mois par mois, recherche, fiche avec ♥ par jour, export pour tableur. Contrôle « un ♥ par adresse internet », qui signale si le podium en changerait, sans toucher au résultat. Titres et matchs lus dans racing-club/2026/donnees.js (worker/src/emissions.js), sans copie.

- DS-042 · P1 · En cours · L-racing-club-back-office · Difficile (conseillé : Opus 5.5) — Back-office : présenter le classement en plein écran

  Pour la fin de l'émission : un rang par appui, ex aequo ensemble, du Top 10, 5 ou 3 jusqu'à la première, puis les 50 affiches sur un écran. Images et ♥ chargés avant le départ : rien ne change en route. Reste à essayer par Guillaume dans Chrome ou Edge : le vrai plein écran, absent du navigateur intégré de Claude.

- DS-043 · P1 · En cours · L-racing-club-back-office · Moyen (conseillé : Sonnet 5.5) — Back-office : Votants et Visuels refaits, bouton Masquer

  Barre latérale, table dense avec recherche et filtres, fiche à droite, retraits plus discrets avec la liste des votants touchés ; changer de filtre vide la sélection. « Masquer » cache classement, visuels et contacts avant un partage d'écran. Images PNG des visuels identiques à avant (9 comparées à l'octet près).


## Décisions (3)

- 📌 2026-12-31 — « Présenter » montre le classement dans l'émission sans rien ouvrir au public ; « Révéler au public » reste un geste à part. La page publique ne change pas : Top 10 et coup de cœur de chaque mois, comme décidé le 14/12/2026.
- 📌 2026-12-31 — Le masquage est un choix retenu par le navigateur, pas un écran caché à chaque ouverture : voir le classement est l'usage principal.
- 📌 2026-12-31 — Pas de migration de base. Mise en ligne : npx wrangler deploy -c wrangler.admin.toml depuis worker/, par Guillaume.
