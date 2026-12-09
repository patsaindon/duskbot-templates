# Templates DuskBot

Bots prêts à importer dans DuskBot (**Templates → Import**). Ce sont des adaptations maison inspirées de templates Grok Bot, pas les originaux.

> Après chaque importation, réglez le niveau d'approbation du bot avant d'activer une routine.

| Bot | Catégorie | Statut | Fichier |
|---|---|---|---|
| [Budget familial](templates/budget-familial/README.md) | Argent | non testé | [télécharger](templates/budget-familial/budget-familial.dusk.json) |
| [Planificateur de repas](templates/planificateur-repas/README.md) | Maison | non testé | [télécharger](templates/planificateur-repas/planificateur-repas.dusk.json) |
| [Assistant Gmail](templates/assistant-gmail/README.md) | Productivité | non testé | [télécharger](templates/assistant-gmail/assistant-gmail.dusk.json) |
| [Concepteur de bots](templates/concepteur-de-bots/README.md) | Productivité | non testé | [télécharger](templates/concepteur-de-bots/concepteur-de-bots.dusk.json) |
| [Oreille tendue](templates/oreille-tendue/README.md) | Productivité | non testé | [télécharger](templates/oreille-tendue/oreille-tendue.dusk.json) |
| [Dénicheur de titres](templates/denicheur-titres/README.md) | Argent (simulation) | non testé | [télécharger](templates/denicheur-titres/denicheur-titres.dusk.json) |
| [Éclaireur de marché](templates/trading-factice-eclaireur/README.md) | Argent (simulation) | non testé | [télécharger](templates/trading-factice-eclaireur/trading-factice-eclaireur.dusk.json) |
| [Éclaireur Kraken (crypto)](templates/trading-factice-eclaireur-kraken/README.md) | Argent (simulation) | non testé | [télécharger](templates/trading-factice-eclaireur-kraken/trading-factice-eclaireur-kraken.dusk.json) |
| [Gardien du risque](templates/trading-factice-risque/README.md) | Argent (simulation) | non testé | [télécharger](templates/trading-factice-risque/trading-factice-risque.dusk.json) |
| [Trader fictif](templates/trading-factice-trader/README.md) | Argent (simulation) | non testé | [télécharger](templates/trading-factice-trader/trading-factice-trader.dusk.json) |
| [Bilan du bureau](templates/trading-factice-bilan/README.md) | Argent (simulation) | non testé | [télécharger](templates/trading-factice-bilan/trading-factice-bilan.dusk.json) |

Les quatre bots « trading factice » forment une chaîne : voir le [guide du Bureau de trading factice](docs/trading-factice.md). Simulation seulement, aucun ordre réel.

La validation détecte les clés connues et certains mots de passe écrits en clair, mais pas tout. Relisez un template avant de le publier.

## Valider localement (Node 24, pnpm 10.33.0)
```sh
git clone https://github.com/DuskBotAI/duskbot .duskbot
git -C .duskbot checkout 665a46fe67fd30f995d1787c805604692ff74c92
cd .duskbot && pnpm install --frozen-lockfile --ignore-scripts && cd ..
node --test scripts/validate.test.ts
node scripts/validate.ts
```
