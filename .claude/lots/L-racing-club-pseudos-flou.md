# L-racing-club-pseudos-flou · Racing Club — Instagram et X ensemble, classement flouté

_dartois-studio — page de lot dérivée de `suivi.json` le 31/12/2026 18:51. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Mergé — à déployer · Moyen · branche `lot/racing-club-pseudos-flou` · 0 ticket(s) ouvert(s) · 100 % fait (3/3 points)_

Parcours : ~~Modifié~~ → ~~Rangé (commit)~~ → ~~Envoyé (push)~~ → ~~Proposé (PR)~~ → **[ Intégré (merge) ]** → Déployé (déploiement) → Terminé

## But

Laisser ses deux pseudos, et masquer le classement sans vider l'écran. Le lot se clôt quand la base, les deux programmes et la page sont en ligne.

## Tickets ouverts (0)

_Aucun._

## Livrés (2)

- DS-045 · Fait — Rétro 2026 : Instagram et X ensemble dans la fenêtre du prénom
- DS-046 · Fait — Back-office : le classement masqué est flouté

## Décisions (3)

- 📌 2026-12-31 — Sous le flou, un faux classement : affiches mélangées et cœurs inventés. Une affiche se reconnaît à ses couleurs même floutée ; flouter le vrai classement donnerait le podium pendant un partage d'écran. Une ligne à l'écran le dit.
- 📌 2026-12-31 — Le programme des votes accepte encore l'ancien envoi (un seul pseudo et son réseau) : une page restée ouverte continue de marcher. Mise en ligne par Guillaume, depuis worker/, AVANT l'intégration dans main : migration 0009, npx wrangler deploy, npx wrangler deploy -c wrangler.admin.toml. Dans l'autre ordre, les pseudos seraient perdus.
- 📌 2026-12-31 — Migration 0009, programme des votes et back-office mis en ligne le 31/12/2026, avec l'accord de Guillaume. Reste l'intégration dans main, qui met la page en ligne.
