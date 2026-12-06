# Assistant Gmail

Classe les courriels par libellés `Bot/` et résume les importants (7 h 30, 12 h, 16 h 30).

**Statut : non testé** sur une instance. Création maison.

## Importer
1. Si ton niveau d'approbation par défaut est l'accès complet, tiens compte qu'un bot importé démarre à ce niveau.
2. **Templates → Import**, choisir `assistant-gmail.dusk.json`, vérifier l'aperçu, ajouter.
3. Dans le profil du bot, régler tout de suite l'approbation à **Ask for approval** et **Sending on your behalf** à **Ask every time**.
4. Connecter Gmail par **Connected apps** avec Composio, puis donner l'accès à ce bot. Le connecteur courriel intégré (mot de passe d'application) lit et envoie, mais n'a pas d'outil de libellés.
5. Limiter si possible les outils Gmail du bot à la lecture, aux libellés et aux brouillons.
6. Répondre aux questions de démarrage, puis demander : « Propose un classement des 10 derniers courriels sans rien modifier. »
7. Lancer une routine à la main, vérifier les libellés, puis activer les routines.

## Notifications
Jumeler son téléphone à DuskBot pour recevoir les réponses du bot en notification. Le tri suit l'horaire : ce n'est pas une alerte instantanée.

## Confidentialité
Le contenu des courriels passe par le moteur IA choisi et par Composio. Utiliser un compte personnel, pas un compte professionnel sans autorisation.
