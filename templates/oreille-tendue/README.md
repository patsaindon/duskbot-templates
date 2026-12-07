# Oreille tendue

Guette Reddit, Hacker News, les sites de nouvelles et X pour les mentions publiques de ton nom ou ta marque, et envoie un résumé les jours de semaine (8 h) quand il y a du nouveau.

**Statut : non testé** sur une instance. Création maison, inspirée du bot Grok « Overheard » (Grok Bot Team) — seule la page de liste publique a été consultée (le texte des instructions internes n'y est pas affiché), alors les instructions ci-dessous sont une conception originale basée sur son comportement décrit, pas une copie du bot d'origine.

## Importer
1. Si ton niveau d'approbation par défaut est l'accès complet, tiens compte qu'un bot importé démarre à ce niveau.
2. **Templates → Import**, choisir `oreille-tendue.dusk.json`, vérifier l'aperçu, ajouter.
3. Dans le profil du bot, régler tout de suite l'approbation à **Ask for approval**.
4. Répondre aux questions de démarrage : le nom, la marque et les liens à surveiller, les mots à exclure, les sources additionnelles voulues (YouTube, Instagram, TikTok) et l'heure du résumé.
5. Pour une meilleure couverture de X, connecter l'application X (Twitter) par **Connected apps** ; sinon le bot utilise la recherche web générale.
6. Lancer la routine à la main une première fois, vérifier le résumé, puis l'activer.

## Notifications
Jumeler son téléphone à DuskBot pour recevoir le résumé en notification. Le résumé suit l'horaire : ce n'est pas une alerte instantanée.

## Confidentialité
Le bot ne rapporte que des mentions déjà publiques. Il ne publie, ne commente ni ne réagit jamais à ta place.
