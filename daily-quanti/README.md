# Daily quanti — les requêtes M

Trois requêtes Power Query qui alimentent le tableau de bord Power BI du directeur d'agence,
sans qu'aucun chiffre soit recopié à la main.

| Requête | Rôle |
| --- | --- |
| `Parametres` (`DossierExport`) | Chemin du dépôt quotidien du SI. Le seul endroit à modifier. |
| `Export_Daily` | Prend le fichier CSV le plus récent, nettoie les en-têtes, tape les colonnes. |
| `Controle_Fraicheur` | Échoue si l'export du jour manque, pour ne jamais afficher une veille qui a l'air du jour. |

## Mise en place

1. Excel ou Power BI Desktop : **Données > Obtenir les données > Requête vide**, puis **Éditeur avancé**.
2. Coller le contenu de `Parametres.pq`, renommer la requête `DossierExport`, valider le chemin.
3. Même chose pour `Export_Daily.pq` et `Controle_Fraicheur.pq`.
4. Charger `Controle_Fraicheur` : c'est la table que consomme le modèle Power BI.

## Actualisation

- Le fichier du SI est déposé chaque nuit à 6 h dans le dossier surveillé.
- Power BI Service : **Paramètres du modèle sémantique > Actualisation planifiée**, 6 h 15, une fois par jour.
- Dossier sur un serveur de fichiers : une **passerelle d'entreprise** est nécessaire, sinon l'actualisation échoue en silence.
- Le garde-fou rend l'échec visible : le rapport affiche une erreur, pas des chiffres périmés.

Code de démonstration, générique : les colonnes et le chemin sont à adapter au SI du client.
