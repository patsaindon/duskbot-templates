# Templates DuskBot

Bots prêts à importer dans DuskBot (**Templates → Import**). Ce sont des adaptations maison inspirées de templates Grok Bot, pas les originaux.

> Après chaque importation, réglez le niveau d'approbation du bot avant d'activer une routine.

| Bot | Catégorie | Statut | Fichier |
|---|---|---|---|
| [Budget familial](templates/budget-familial/README.md) | Argent | non testé | [télécharger](templates/budget-familial/budget-familial.dusk.json) |
| [Planificateur de repas](templates/planificateur-repas/README.md) | Maison | non testé | [télécharger](templates/planificateur-repas/planificateur-repas.dusk.json) |

La validation détecte les clés connues et certains mots de passe écrits en clair, mais pas tout. Relisez un template avant de le publier.

## Valider localement (Node 24, pnpm 10.33.0)
```sh
git clone https://github.com/DuskBotAI/duskbot .duskbot
git -C .duskbot checkout 665a46fe67fd30f995d1787c805604692ff74c92
cd .duskbot && pnpm install --frozen-lockfile --ignore-scripts && cd ..
node --test scripts/validate.test.ts
node scripts/validate.ts
```
