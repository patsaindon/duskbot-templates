# Concepteur de bots

Te pose quelques questions, puis rédige le fichier `.dusk.json` d'un nouveau bot Duskbot (un travail, des interdits clairs, aucun accès en trop).

**Statut : non testé** sur une instance. Adaptation maison inspirée de « dr eggbot » (Grok Bot Team) d'après sa description sur la fiche de la place de marché, pas ses instructions originales : ce n'est pas le bot d'origine.

## Ce qu'il fait et ne fait pas
- Il t'interviewe, rédige le fichier, puis, **seulement après ton accord explicite**, crée une branche `concepteur/<slug>` et ouvre une **pull request en brouillon** dans `patsaindon/duskbot-templates`. Il ne pousse jamais sur la branche principale et ne fusionne jamais.
- Il n'ajoute que `templates/<slug>/` (fichier + README) et une ligne au README racine. Il ne touche à aucun autre template, ni au workflow, ni aux scripts.
- Il ne crée aucun bot dans Duskbot (l'outil `CreateAgent` de Grok Bot n'existe pas ici) : tu importes toi-même le fichier après la fusion.
- Il suit les règles du dépôt : un bot par fichier, approbation « ask », aucune connexion ni clé, routines désactivées à l'import. La validation de la pull request tranche : il ne déclare jamais un fichier valide.

## Importer
1. **Templates → Import**, choisir `concepteur-de-bots.dusk.json`, vérifier l'aperçu, ajouter.
2. Dans le profil du bot, régler tout de suite l'approbation à **Ask for approval**.
3. Connecter GitHub par **Connected apps** (Composio), puis donner l'accès à ce bot seulement. Si possible, limiter l'accès au seul dépôt `duskbot-templates` et refuser tout droit d'administration, de suppression ou de gestion des secrets.
4. Demander par exemple : « Conçois-moi un bot qui … ». Dire « dépose-le » seulement après avoir relu le brouillon.
5. Relire la pull request, attendre la validation verte, fusionner toi-même, puis importer le nouveau bot.

## Confidentialité
Ne lui donne ni mot de passe, ni clé, ni donnée personnelle réelle : ça finirait dans un fichier de dépôt. Le contenu des échanges passe par le moteur IA choisi et par Composio.
