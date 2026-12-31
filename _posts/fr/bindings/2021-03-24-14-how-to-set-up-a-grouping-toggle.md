---
title: 'Regroupement dynamique : préparer la bascule'
description: 'Préparez un graphique au regroupement variable : requête de graphique, requête personnalisée avec noms API, bascule et sélection obligatoire.'
lang: fr
section: bindings
number: 14
slug: how-to-set-up-a-grouping-toggle
nav: Bascule de groupe
icon: toggle-left
permalink: "/fr/bindings/how-to-set-up-a-grouping-toggle/"
video: gGfPFYeHgh8
start: 37.4
end: 369.2
moments:
- at: 37
  label: Le cas d'usage
- at: 95
  label: Ce que nous voulons construire
- at: 126
  label: Créer la requête du graphique
- at: 204
  label: Créer la requête personnalisée
- at: 230
  label: Utiliser les noms API des champs
- at: 287
  label: Voir les deux requêtes en JSON
- at: 331
  label: Rendre la sélection obligatoire
questions:
- q: Pourquoi les valeurs d'un regroupement dynamique doivent-elles être des noms API ?
  a: La valeur remplace le champ dans la requête, et la requête ne connaît que les noms API. Le libellé ne sert qu'à la bascule vue par l'utilisateur.
- q: Pourquoi la bascule d'un regroupement doit-elle être en sélection unique obligatoire ?
  a: Un graphique avec ce binding a toujours besoin d'un regroupement. Si l'utilisateur pouvait vider la bascule, le binding ne renverrait rien et le graphique échouerait.
snippets:
- title: La requête personnalisée derrière la bascule
  lang: json
  code: |
    "Group_By_1": {
      "type": "staticflex",
      "label": "Group By",
      "selectMode": "singlerequired",
      "values": [
        { "display": "Type", "value": "AccountId.Type" },
        { "display": "Industry", "value": "AccountId.Industry" }
      ],
      "start": { "display": ["Type"] }
    }
links:
- title: Lier une requête personnalisée à d'autres
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-static-step.html
---
Le but : un graphique et une bascule. Choisissez « Type » et les barres montrent les types de compte. Choisissez « Industry » et le même graphique montre les secteurs.

1. Créez une requête sur un jeu qui a les deux champs. Groupez par type de compte et donnez-lui un nom clair, car le binding utilisera son ID.
2. Créez une requête personnalisée pour les choix. L'affichage est ce que lisent les utilisateurs. La valeur est le nom API du champ, par exemple `AccountId.Type`.
3. Placez une bascule sur le tableau de bord et reliez-la à la requête personnalisée.
4. Mettez le type de sélection de cette requête sur unique, obligatoire.
5. Enregistrez le tableau de bord avant de toucher au JSON.

La valeur doit correspondre exactement au nom API, avec les mêmes majuscules. Une petite faute ressemble ensuite à un binding cassé.

Notez l'ID de chaque requête. Le concepteur ajoute souvent un numéro au nom saisi, comme `_1`.
