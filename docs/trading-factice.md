# Bureau de trading factice

Quatre bots qui travaillent en chaîne sur de l'argent **virtuel**. Aucun ne peut passer un ordre réel : il n'y a ni exchange, ni wallet, ni clé d'API dans cette installation.

```
Éclaireur  ->  Gardien du risque  ->  Trader fictif  ->  Bilan
(signaux)      (approuve/refuse)      (positions)        (verdict)
        \______________ classeur Google Sheets « Trading factice » ______________/
```

| Bot | Écrit dans | Horaire |
|---|---|---|
| [Éclaireur de marché](../templates/trading-factice-eclaireur/README.md) | Signaux | 8 h, 14 h, 20 h |
| [Gardien du risque](../templates/trading-factice-risque/README.md) | Signaux (statut, motif) | 8 h 15, 14 h 15, 20 h 15 |
| [Trader fictif](../templates/trading-factice-trader/README.md) | Portefeuille | 8 h 30, 14 h 30, 20 h 30 |
| [Bilan du bureau](../templates/trading-factice-bilan/README.md) | Journal | 21 h, dimanche 21 h 30 |

## Installation
1. Importe le classeur de départ [`modeles/bureau-trading-factice.xlsx`](../modeles/bureau-trading-factice.xlsx) dans Google Sheets (Fichier > Importer) et nomme-le « Trading factice ». Il contient les onglets Config, Signaux, Portefeuille et Journal avec leurs colonnes, plus un **Tableau de bord** et une Courbe qui se calculent seuls.
2. Dans **Config**, vérifie les cellules jaunes (capital 10 000 $, risque 1 % par trade, 5 positions max, perte max du jour 3 %, frais 0,5 %, glissement 0,5 %) et inscris ta liste de suivi.
3. Importe les quatre fichiers `.dusk.json`, règle l'approbation de chacun à **Ask for approval**, connecte Google Sheets à chacun.
4. Lance chaque bot à la main dans l'ordre (Éclaireur, Gardien, Trader, Bilan) et vérifie le classeur. Active ensuite les routines.

## Règles du jeu
- Au moins **4 semaines et 30 trades fermés** avant de tirer une conclusion.
- Compare toujours au simple achat-conservation : une stratégie qui ne le bat pas n'apporte rien.
- Ce que la simulation ignore : liquidité réelle, exécution partielle, pannes, manipulation de petits tokens. Un bon résultat simulé n'est pas une promesse.
- Ne passe pas à de l'argent réel sur la foi d'un seul bilan, ni sur celle d'un post promotionnel.

## Variante : Éclaireur Kraken (crypto)
Pour des cryptos en dollars canadiens, remplace l'Éclaireur de marché par [Éclaireur Kraken](../templates/trading-factice-eclaireur-kraken/README.md). Il lit seulement les données publiques de Kraken (aucune clé, aucun compte) et applique des règles chiffrées. Le reste de la chaîne reste en simulation dans le classeur.

## Passer au réel (plus tard, et seulement si le bilan le justifie)
- Clé Kraken distincte, d'abord en lecture seule. Le droit de trader seulement après 4 semaines et 30 trades concluants, jamais celui de retirer.
- Chaque ordre approuvé par toi. Jamais de clé dans le chat, dans un template ou dans le dépôt.
