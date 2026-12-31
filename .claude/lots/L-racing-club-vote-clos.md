# L-racing-club-vote-clos · Racing Club — clore le vote avant la révélation

_dartois-studio — page de lot dérivée de `suivi.json` le 31/12/2026 18:21. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_En cours · Moyen · branche `claude/gracious-chatelet-894999` · 1 ticket(s) ouvert(s) · 0 % fait (0/2 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## But

Que le résultat publié soit exactement celui présenté dans l'émission. Le lot se clôt quand le programme des votes, le back-office et la page sont en ligne.

## Tickets ouverts (1)

- DS-044 · P1 · En cours · L-racing-club-vote-clos · Moyen (conseillé : Sonnet 5.5) — Rétro 2026 : clore le vote avant de révéler le résultat

  Un état « Vote clos » entre « Vote ouvert » et « Résultat révélé » : plus aucun ♥ posé ni retiré, totaux toujours cachés au public. Le classement présenté dans l'émission est celui qui sera révélé. Back-office : « Clore le vote », puis « Révéler au public » ou « Rouvrir le vote », état dans la barre latérale. Page publique : le vote est clos, résultat dans une prochaine émission ; une page déjà ouverte bascule au premier ♥ refusé. Texte public validé par Guillaume. Reste : la PR, une fois DS-041 à DS-043 commités.


## Décisions (5)

- 📌 2026-12-31 — Pas de migration : le réglage retro_revelation prend une troisième valeur, 'clos' (à côté de 'non' et 'oui'). L'ancien programme des votes la lit comme « vote ouvert » : le mettre en ligne avant le back-office.
- 📌 2026-12-31 — Le back-office ne propose « Révéler au public » que si le vote est clos : le classement ne bouge plus entre la présentation et la révélation, sauf si un votant est retiré (un avertissement le dit).
- 📌 2026-12-31 — Vote clos, un votant ne peut plus donner ni changer son prénom, mais peut encore l'effacer : la page promet « effaçable jusqu'à la révélation ».
- 📌 2026-12-31 — Construit sur L-racing-club-back-office (DS-041 à DS-043), à intégrer d'abord. Mise en ligne par Guillaume, depuis worker/ : npx wrangler deploy, puis npx wrangler deploy -c wrangler.admin.toml, puis l'intégration de la page dans main.
- 📌 2026-12-31 — Texte public du vote clos validé par Guillaume : « Le vote est clos. Merci à tous ceux qui ont mis des cœurs ! Le résultat sera révélé dans une prochaine émission. » Pas de date annoncée.
