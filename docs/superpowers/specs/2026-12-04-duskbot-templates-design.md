# Conception : dépôt de templates Duskbot

Date : 2026-12-04. Statut : à approuver.
Emplacement prévu : `docs/superpowers/specs/` dans le dépôt.

## Intention
Importer facilement des templates de bots, inspirés de Grok Bot, dans ton instance Duskbot.

## Objectifs
- Un fichier `.dusk.json` par bot, importable par **Templates → Import**.
- Un index lisible pour trouver un bot et le télécharger.
- Un fichier invalide est détecté avant l'importation.

## Non-objectifs
- Copier les instructions originales des bots Grok.
- Synchroniser ou importer automatiquement dans l'instance.
- Construire le générateur (B) dans cette première version.

## À éviter
- Des secrets ou des données personnelles dans un template.
- Un bot qui agit sans approbation (paiement, envoi, achat, suppression).
- Présenter une adaptation comme le bot original.

## Approches considérées
| Approche | Avantage | Compromis | Décision |
|---|---|---|---|
| A. Catalogue de `.dusk.json` | Simple, importation directe | Création manuelle, un bot à la fois | **Choisie** |
| B. A + générateur depuis une URL | Ajout plus rapide | Dépend du site, brouillons pauvres | Explorée ci-dessous |
| C. Passer par Grok « Move in » puis exporter | Plus fidèle | Forfait Grok, étapes manuelles | Écartée |

## Conception de A
Dépôt GitHub privé `duskbot-templates` (nom proposé).

```
README.md                      index : nom, catégorie, statut, lien
templates/<slug>/
    <slug>.dusk.json           fichier à importer
    README.md                  source Grok, auteur, réglages, test
scripts/validate.ts
.github/workflows/validate.yml
docs/superpowers/specs/
```

**Format.** `openmaus.package`, version 2, validé par le schéma dans `shared/package-format.ts` de DuskBot. Un bot par fichier, sans `team.leader` (sinon le bot peut devenir Chief of Staff), la détection des mots de passe en clair restant partielle, instructions en français québécois dans `soul`.

**Premiers templates.** `budget-familial` et `planificateur-repas`, rédigés à partir de nos versions.

**Sécurité.** Approbation `ask` dans le fichier, mais ce n'est qu'une suggestion : selon le code de DuskBot, un bot importé démarre au niveau par défaut de l'espace (accès complet hors espace d'entreprise hébergé). Chaque README demande donc de régler le niveau d'approbation juste après l'importation, avant d'activer une routine. Aucune connexion, aucune note mémoire, aucune valeur personnelle. Les routines arrivent en pause à l'importation.

**Validation (GitHub Actions, Node 24).** Cloner DuskBot à un commit fixé (départ : `665a46fe67fd30f995d1787c805604692ff74c92`), installer ses dépendances, passer chaque fichier dans `parsePackageDocument(..., { trust: "file" })`. Échouer aussi si les détecteurs de secrets signalent quelque chose, ou si le nom du fichier diffère du slug. Le code de DuskBot n'est pas copié dans le dépôt (licence PolyForm Noncommercial).

**Critère de réussite.** La validation passe et les deux fichiers s'importent dans ton instance. Un template reste marqué « non testé » jusque-là.

## Exploration de B
Constats du 2026-12-04 :
- `robots.txt` permet les pages de templates et annonce un sitemap. Il interdit entre autres `/api/inspect`.
- La page Home Budget Keeper indique que les instructions sont incluses, mais ne les affiche pas : elles restent sur x.ai. Aucune API de l'annuaire ni exportation JSON n'y a été relevée.
- Le flux `rss.xml` donne 50 éléments (titre, lien, description souvent tronquée, date).
- Le pied de page attribue les données du catalogue sous CC BY 4.0 (grokbot.dev). La portée sur chaque description n'a pas été vérifiée.
- Le site est bloqué depuis le shell de cette session. L'accès depuis GitHub Actions ou ton poste n'a pas été testé.

| Variante | Fonctionnement | Verdict |
|---|---|---|
| B1. Squelette | Script : URL → nom, catégorie, source, description, JSON à compléter | **Recommandée** si B est fait |
| B2. Rédaction par IA | B1 + un modèle rédige les instructions | Plus tard : clé, coût, révision obligatoire |
| B3. Surveillance RSS | Signale les nouveaux templates | Faible valeur : seulement 50 éléments |

**Déclencheur pour bâtir B1 :** après environ 5 templates, si la création manuelle te pèse. Avant, vérifier la structure HTML réelle depuis ton poste. B1 garde l'attribution et laisse le brouillon marqué « à réviser ».

## Laissé à l'implémentation
Couleurs et apparence des bots, présentation de l'index, détails du script de validation.

## Choix que j'ai faits (à corriger au besoin)
Dépôt privé, nom `duskbot-templates`, français québécois, routines : lundi 8 h (budget) et jeudi 8 h (repas).
