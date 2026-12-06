# Éclaireur Kraken (crypto)

Cherche des signaux d'achat fictifs sur des paires en CAD avec les données **publiques** de Kraken (8 h, 14 h, 20 h). Remplace l'Éclaireur de marché : n'active pas les deux.

Un des quatre bots du **Bureau de trading factice**. Voir [le guide du bureau](../../docs/trading-factice.md) pour l'installation en équipe.

**Statut : non testé** sur une instance. Création maison, pas un template Grok Bot.

**Simulation seulement.** Aucun ordre réel, aucun portefeuille, aucune clé d'API. Aucune clé d'API, aucun compte Kraken touché. Il lit seulement api.kraken.com/0/public.

## Importer
1. **Templates → Import**, choisir `trading-factice-eclaireur-kraken.dusk.json`, vérifier l'aperçu, ajouter.
2. Dans le profil du bot, régler tout de suite l'approbation à **Ask for approval** (un bot importé démarre au niveau par défaut de l'espace).
3. Connecter Google Sheets par **Connected apps** (Composio), puis donner l'accès à ce bot seulement.
4. Le bot doit pouvoir ouvrir des adresses web (api.kraken.com). S'il ne le peut pas, il le dit et ne crée aucun signal.
5. Remplace l'Éclaireur de marché : n'active pas les deux. Garde le reste de la chaîne (Gardien, Trader fictif, Bilan).
6. Au démarrage, donne-lui 5 à 8 paires en CAD ; il vérifie que chacune répond avant de l'inscrire. Règle `frais_pct` et `glissement_pct` dans Config d'après tes vrais frais Kraken.
7. Répondre aux questions de démarrage, puis lancer une routine à la main avant d'activer l'horaire.

## Règles de signal (hypothèse à tester, pas une méthode éprouvée)
Tendance haussière (M20 > M50 sur bougies de 4 h), prix en repli vers M20, écart acheteur-vendeur d'au plus 0,5 %, volume suffisant, stop sous le creux des 12 dernières bougies, cible à 2 pour 1 au minimum. Le Bilan dira si ça fonctionne ; sinon, on change les règles.

## Clé d'API
Aucune. Ne donne jamais de clé Kraken à ce bot. Pour du réel plus tard, voir le guide du bureau.

## Confidentialité
Le contenu du classeur et les pages consultées passent par le moteur IA choisi et par Composio. N'y mets aucun identifiant ni aucune donnée bancaire.
