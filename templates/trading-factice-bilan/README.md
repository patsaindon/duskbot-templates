# Bilan du bureau

Bilan quotidien (21 h) et hebdomadaire (dimanche 21 h 30) avec verdict prudent.

Un des quatre bots du **Bureau de trading factice**. Voir [le guide du bureau](../../docs/trading-factice.md) pour l'installation en équipe.

**Statut : non testé** sur une instance. Création maison, pas un template Grok Bot.

**Simulation seulement.** Aucun ordre réel, aucun portefeuille, aucune clé d'API. Écrit seulement au Journal.

## Importer
1. **Templates → Import**, choisir `trading-factice-bilan.dusk.json`, vérifier l'aperçu, ajouter.
2. Dans le profil du bot, régler tout de suite l'approbation à **Ask for approval** (un bot importé démarre au niveau par défaut de l'espace).
3. Connecter Google Sheets par **Connected apps** (Composio), puis donner l'accès à ce bot seulement.
4. Répondre aux questions de démarrage, puis lancer une routine à la main avant d'activer l'horaire.

## Confidentialité
Le contenu du classeur et les pages consultées passent par le moteur IA choisi et par Composio. N'y mets aucun identifiant ni aucune donnée bancaire.
