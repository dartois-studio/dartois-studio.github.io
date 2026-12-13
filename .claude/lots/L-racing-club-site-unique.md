# L-racing-club-site-unique · Racing Club — un seul site : rétro, duels et classement

_dartois-studio — page de lot dérivée de `suivi.json` le 13/12/2026 23:35. **Ne pas éditer** : régénérer avec `.claude\generate-suivi.ps1`. Les autres lots : `.claude/suivi-actif.md`._

_Planifié · Difficile · branche `lot/racing-club-site-unique` · 1 ticket(s) ouvert(s) · 0 % fait (0/3 points)_

Parcours : **[ Modifié ]** → Rangé (commit) → Envoyé (push) → Proposé (PR) → Intégré (merge) → Déployé (déploiement) → Terminé

## Reprise (2026-12-13)

- **Arrêt** — DS-016 codé et rangé (commits 3e1761c maquette, e018080 site) sur lot/racing-club-site-unique, rien envoyé : racing-club/index.html (rétro + duels en racine fantôme, onglets, frise 16 écrans, adresses par écran), renvois racing-club-podcast/ et racing-club/2026/, bascule d'arrivée (worker : /api/retro, POST /api/site/arrivee, admin.html). Essais locaux verts : retro:essai 27/27, admin:essai 115/115, navigateur téléphone et PC.
- **Reste** — 1. Envoyer (push) la branche et ouvrir la PR du lot, accord de Guillaume donné (« Oui, envoie et propose ») ; dernier commit de la PR : DS-016 à Fait, lot à « Mergé — à déployer ». 2. Avec Guillaume, mettre en ligne programme des votes et back-office (npx wrangler deploy, puis -c wrangler.admin.toml ; pas de migration, voir worker/wrangler.toml).

## But

Regrouper la rétro 2026 (racing-club/2026/) et la page des duels et du classement (racing-club-podcast/) en un seul site à dartois.studio/racing-club/, avec un en-tête commun « Rétro · Duels · Classement », pour qu'on sache toujours où on est et qu'aucune page ne soit une impasse. Les duels ne changent pas encore (lot suivant, L-racing-club-duels-simples). Le lot se clôt quand le site regroupé est en ligne et que les anciennes adresses mènent au bon onglet.

## Tickets ouverts (1)

- DS-016 · P2 · En cours · L-racing-club-site-unique · Difficile (conseillé : Opus 5.5) — Racing Club : regrouper rétro, duels et classement en un seul site

  Idée de Guillaume du 13/12/2026, retenue mais sortie du lot L-racing-club-retro-2026 (voir ses décisions) : regrouper la rétro 2026 (racing-club/2026/), les duels et le classement (racing-club-podcast/) en un seul site, avec des duels simplifiés. À cadrer avec Guillaume avant tout code : quelle adresse, ce que deviennent les duels, et le sort de la page actuelle. D'ici là, la page des duels ne change pas.
  Cadré avec Guillaume le 13/12/2026 (décisions du lot L-racing-club-site-unique) : un seul site à dartois.studio/racing-club/, un en-tête commun « Rétro · Duels · Classement », la frise de la rétro devient son sommaire complet, l'onglet Classement montre le championnat des duels. La simplification des duels part dans un second lot (DS-017).
  Modèle recommandé : Opus 5.5 (conception à trancher).


## Décisions (11)

- 📌 2026-12-13 — Constats du cadrage (DS-016) : la page des duels a son propre en-tête (« Jouer · Classement · Racing Awards ») sans lien vers la rétro, c'est une impasse ; la frise de la rétro ne couvre que les 12 mois sur 17 écrans (l'ouverture et les écrans de fin, dont Merci, n'ont pas d'onglet, remarque de Guillaume) ; trois votes se ressemblent (cœurs, duels, Racing Awards) ; la rétro est un événement de fin d'année, les duels vivent toute l'année.
- 📌 2026-12-13 — Principes acceptés par Guillaume (« faire ça de manière pro, que ce soit fluide ») : un seul en-tête partout (logo, Rétro · Duels · Classement, S'abonner) ; on sait toujours où on est (onglet actif marqué, frise sur l'écran en cours) ; chaque écran a son lien, partageable, et le bouton retour du navigateur marche ; jamais d'impasse ; changer d'onglet ne fait pas clignoter la page ; le téléphone d'abord (les visiteurs viennent de X et d'Instagram).
- 📌 2026-12-13 — Adresse, tranché par Guillaume : dartois.studio/racing-club/ (déjà imprimée sur les images partagées) devient le site. racing-club-podcast/ et racing-club/2026/ renvoient au bon onglet, en gardant #classement et le paramètre ?api= des essais locaux, pour que les liens déjà partagés marchent toujours.
- 📌 2026-12-13 — Écran d'arrivée, tranché par Guillaume : la rétro tant que dure le vote et quelques semaines après la révélation, puis les duels. La bascule se fait par un bouton du back-office, comme la révélation. Pas de page d'accueil intermédiaire (un clic de plus).
- 📌 2026-12-13 — Frise de la rétro, tranché par Guillaume : elle devient le sommaire complet, un onglet par écran. PC : « 2026 · Janv. … Déc. · ★ L'élue · Merci · La suite » ; téléphone : « ● J F M A M J J A S O N D ★ ✉ ▶ » (pictos à dessiner, à vérifier en 360 px de large). L'écran « classement des duels » quitte la fin de la rétro, puisqu'il a son onglet : le dernier écran mène aux duels par un bouton « Passer aux duels → ».
- 📌 2026-12-13 — Onglet Classement, tranché par Guillaume : le championnat des duels en direct. Après la révélation, l'affiche de l'année élue par les cœurs s'affiche en tête, sous un titre qui dit clairement quel vote l'a élue ; avant, elle reste secrète.
- 📌 2026-12-13 — Découpage accepté par Guillaume : deux lots. Celui-ci regroupe le site (en-tête, onglets, frise complète, redirections, bascule du back-office) ; les duels simplifiés suivent dans L-racing-club-duels-simples (DS-017). Le choix technique (une page ou plusieurs sous un même en-tête) reste à Claude, tant que les principes ci-dessus tiennent.
- 📌 2026-12-13 — Choix technique de Claude, montré dans la maquette maquettes/racing-club/site-unique/ : une seule page à racing-club/, les trois onglets sont des calques de la même page (changer d'onglet ne recharge rien). Chaque écran a son adresse (#2026, #janvier… #decembre, #elue, #merci, #la-suite, #duels, #classement, #awards) ; un clic ajoute une étape à l'historique du navigateur, glisser d'un écran à l'autre ne fait que mettre l'adresse à jour. L'adresse nue ouvre l'écran d'arrivée réglé au back-office.
- 📌 2026-12-13 — En-tête sur PC, tranché par Guillaume sur la maquette : variante B, logo, frise, Rétro · Duels · Classement et S'abonner sur une seule ligne. Mesuré : elle tient dès 1280 px de large ; en dessous (1024 px), la frise repasse sous le menu, sans libellé coupé. Sur téléphone, la frise est toujours sous le menu ; en 360 px, l'en-tête tient sur une ligne grâce à des marges réduites.
- 📌 2026-12-13 — Maquette validée par Guillaume (« on regroupe ») : les pictos de la frise sur téléphone (● ★ ✉ ▶) et, avant la révélation, un « ? » avec « Mettre mes cœurs → » en tête de l'onglet Classement.
- 📌 2026-12-13 — Réalisation (choix de Claude) : la rétro devient racing-club/index.html ; la page des duels y vit dans une racine fantôme (<template shadowrootmode>), pour que ses styles et ses identifiants ne se mêlent pas à ceux de la rétro, et le script de la rétro la pilote par RC_DUELS (onglet montré, affiche élue). racing-club-podcast/ et racing-club/2026/ deviennent des renvois (#jouer et l'adresse nue → #duels, #classement, #awards ; la rétro → #2026), ?api= gardé. L'écran d'arrivée est le réglage site_arrivee de la table reglages (pas de migration), dit par GET /api/retro et basculé au back-office (POST /api/site/arrivee, onglet Rétro 2026).
