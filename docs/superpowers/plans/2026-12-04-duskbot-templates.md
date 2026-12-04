# Dépôt de templates Duskbot : plan de réalisation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (or subagent-driven-development) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Un dépôt privé de fichiers `.dusk.json` validés, importables par Templates → Import.

**Architecture:** Un dossier par bot. Un script de validation importe le lecteur de format depuis un clone de DuskBot à un commit fixé, passé par la variable `DUSKBOT_DIR`.

**Tech Stack:** Node 24, TypeScript natif, `node:test`, pnpm 10.33.0 (dans le clone), GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-04-duskbot-templates-design.md`

## Global Constraints
- DuskBot fixé à `665a46fe67fd30f995d1787c805604692ff74c92` ; aucun code copié dans le dépôt.
- Format `openmaus.package`, version 2 ; un bot par fichier ; aucun `team.leader` (révisé à la relecture).
- Chemin : `templates/<slug>/<slug>.dusk.json` et `package.id` = `<slug>`.
- `approval: "ask"`, `enabledAfterInstall: false` ; aucun `connections`, `seed`, ni valeur personnelle.
- Textes en français québécois ; chaque bot est présenté comme une adaptation, non l'original.

## Review Focus
1. JSON mal formé : échec nommant le fichier, les autres fichiers sont quand même vérifiés.
2. Clé ou mot de passe dans un texte : échec nommant la partie, sans afficher la valeur.
3. Aucun template trouvé : échec, jamais un succès vide.
4. Slug différent du dossier, du fichier ou de `package.id` : échec.
5. Routine activée, connexion, `seed` ou plus d'un bot : échec (le lecteur de DuskBot les accepte).

### Task 1: Validateur
**Files:** Create `scripts/validate.ts`, `scripts/validate.test.ts`, `.gitignore` (ignore `.duskbot/`).

**Interfaces:** Produces `validateFile(path: string): Promise<string[]>` (liste d'erreurs, vide = valide) et `validateAll(root: string): Promise<string[]>`. Consomme `parsePackageDocument(value, {trust:"file"})` et `packageSecretFindings(document)` de `$DUSKBOT_DIR/shared/package-format.ts`. En CLI, code de sortie 1 s'il y a des erreurs.

- [ ] Préparer le clone : `git clone https://github.com/DuskBotAI/duskbot .duskbot && git -C .duskbot checkout <commit> && (cd .duskbot && pnpm install --frozen-lockfile --ignore-scripts)`
- [ ] Écrire les tests avec des fichiers temporaires générés depuis un objet valide `base` : `valid file returns []` ; `bad json names file and continues` ; `secret fails without echoing value` (valeur factice de forme clé API, `assert(!errors.join().includes(fake))`) ; `empty root fails` ; `slug mismatch fails` ; `enabled routine, connections, seed, two agents each fail`.
- [ ] `DUSKBOT_DIR=.duskbot node --test scripts/validate.test.ts` : échec attendu (module absent).
- [ ] Implémenter les deux fonctions ; vérifier les règles du dépôt sur le JSON brut, avant la normalisation.
- [ ] Relancer : tous les tests passent.
- [ ] Commit `feat: add template validator`.

### Task 2: Les deux templates et l'index
**Files:** Create `templates/budget-familial/{budget-familial.dusk.json,README.md}`, `templates/planificateur-repas/{planificateur-repas.dusk.json,README.md}`, `README.md`.

**Interfaces:** Consomme le CLI de la tâche 1.

Valeurs : `release` `1.0.0` ; `license` `Private` ; `author.name` `Patrick` ; `runOn` `maus` ; `durationMinutes` 30. Routines `daily` : budget `time` `08:00`, `weekdays` `[1]` ; repas `08:00`, `[4]`. Instructions (`soul`) et consignes de routine : les textes « budget familial » et « planificateur de repas » rédigés dans la conversation « Templates grokbot pour duskbot ».

Sources : `https://www.grokbottemplates.dev/templates/home-budget-keeper` (`https://x.ai/bot/pzjWmXjuMDVkuIPElzbaD`, @DeepDiscussion1) et `https://www.grokbottemplates.dev/templates/meal-planner-createwithima` (`https://x.ai/bot/BR_bVaj5zOasyjWX6ygGg`).

- [ ] `DUSKBOT_DIR=.duskbot node scripts/validate.ts` : échec « aucun template ».
- [ ] Rédiger les deux JSON et leurs README : source, mention d'adaptation, étapes d'importation, **réglage du niveau d'approbation immédiatement après l'importation**, statut « non testé ».
- [ ] Rédiger l'index : nom, catégorie, statut, lien vers le fichier.
- [ ] Relancer la validation : sortie 0.
- [ ] Commit `feat: add budget and meal planner templates`.

### Task 3: GitHub Actions et documents
**Files:** Create `.github/workflows/validate.yml`, `docs/superpowers/specs/…-design.md`, `docs/superpowers/plans/…md`.

- [ ] Workflow sur `push` et `pull_request`, `permissions: contents: read` : checkout, Node 24, pnpm 10.33.0, préparation du clone (tâche 1), tests, validation.
- [ ] Commit `ci: validate templates`, pousser, puis vérifier avec `gh run watch --exit-status` : succès.
- [ ] Manuel (Patrick) : importer les deux fichiers, régler l'approbation, confirmer les routines en pause, puis passer le statut à « testé ».
