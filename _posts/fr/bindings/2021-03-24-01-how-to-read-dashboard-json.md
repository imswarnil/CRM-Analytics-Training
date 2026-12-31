---
title: 'JSON d''un tableau de bord : comment le lire'
description: Ouvrez le JSON d'un tableau de bord CRM Analytics et trouvez widgets, requêtes, filtres globaux et sources connectées, là où vont les bindings.
lang: fr
section: bindings
number: 1
slug: how-to-read-dashboard-json
nav: JSON du tableau
icon: braces
permalink: "/fr/bindings/how-to-read-dashboard-json/"
video: vVw8j_tw7KQ
start: 14.7
end: 365.7
moments:
- at: 14
  label: Ouvrir le JSON d'un tableau de bord
- at: 77
  label: Ce qui se passe au chargement
- at: 126
  label: Requêtes vers la source en direct
- at: 230
  label: Visite d'un vrai fichier
- at: 283
  label: Steps et widgets
- at: 333
  label: Comment un widget nomme sa requête
questions:
- q: Où regarder dans le JSON quand un graphique montre de mauvaises données ?
  a: Trouvez d'abord le widget et lisez sa propriété step. Puis trouvez ce nom sous steps, qui contient la requête, ses filtres et son type.
- q: Quelle différence entre une step et un widget ?
  a: Une step est la requête qui va chercher les données. Un widget est ce que voit l'utilisateur, comme un graphique ou un tableau, et il pointe vers une step.
- q: Comment reconnaître un filtre global dans le JSON ?
  a: Il est dans la section filters au niveau du nœud state, pas dans la requête d'une step.
snippets:
- title: Les parties d'un fichier de tableau de bord
  lang: json
  code: |
    {
      "label": "Sales overview",
      "state": {
        "dataSourceLinks": [],
        "filters": [],
        "steps": {
          "Amount_by_Stage_1": { "type": "aggregateflex" }
        },
        "widgets": {
          "chart_1": {
            "type": "chart",
            "parameters": { "step": "Amount_by_Stage_1" }
          }
        }
      },
      "datasets": []
    }
links:
- title: Guide développeur du JSON de tableau de bord
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
---
Chaque tableau de bord est stocké dans un fichier JSON. En mode édition, appuyez sur Ctrl+E, ou Cmd+E sur Mac, pour l'ouvrir. Il faut le droit de modifier le tableau de bord.

Ces parties comptent pour les bindings :

- **steps** : les requêtes. L'écran dit maintenant « query », mais le fichier dit toujours « step ».
- **widgets** : graphiques, tableaux, bascules et texte, chacun avec ses réglages.
- **filters** : les filtres globaux du tableau de bord.
- **dataSourceLinks** : les connexions entre jeux de données.
- **datasets** : le nom et l'ID de chaque jeu utilisé.

Un widget ne contient pas de données. Sa propriété step donne le nom d'une requête, et ce nom vous mène au bon endroit sous steps. La plupart des changements commencent par cette petite recherche.

Libellés, formats de nombre et couleurs peuvent aussi venir du XMD du jeu : n'attendez pas de tout trouver dans ce fichier.

Enregistrez le tableau de bord avant de modifier son JSON. Une virgule manquante suffit à le casser.
