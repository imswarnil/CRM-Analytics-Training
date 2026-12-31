---
title: Supprimer les lignes en double dans un dataflow
description: Gardez la dernière ligne de chaque enregistrement. Triez par date décroissante, marquez la plus récente avec computeRelative, puis filtrez le reste.
lang: fr
section: dataflows
number: 9
slug: how-to-remove-duplicate-rows
nav: Supprimer les doublons
icon: copy-x
permalink: "/fr/dataflows/how-to-remove-duplicate-rows/"
video: RMf50gmKnng
start: 11.1
end: 426.4
moments:
- at: 11
  label: 'Le but : une ligne par opportunité'
- at: 58
  label: Ajouter un second computeRelative
- at: 86
  label: Tri décroissant, le récent d'abord
- at: 177
  label: Voir comment marche l'indicateur
- at: 254
  label: Filtrer sur l'indicateur
- at: 344
  label: Vérifier les deux jeux
questions:
- q: Comment garder seulement l'enregistrement le plus récent par client dans un dataflow ?
  a: Partitionnez par client et triez par date décroissante dans un computeRelative. Marquez la ligne sans précédente, puis gardez les seules lignes marquées avec un nœud filter.
- q: Comment écrire un nœud filter qui garde les lignes où Status vaut Open ?
  a: Status:EQ:Open, sans guillemets. La comparaison est sensible à la casse. Vous pouvez aussi activer Use SAQL et écrire une condition SAQL.
snippets:
- title: 'Nœud filter : garder la ligne la plus récente'
  lang: json
  code: |
    {
      "Keep_Latest": {
        "action": "filter",
        "parameters": {
          "source": "Add_DupFlag",
          "filter": "DupFlag:EQ:N/A"
        }
      }
    }
links:
- title: 'Salesforce Ben : aperçu des transformations de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Vous avez plusieurs lignes par opportunité et ne voulez que la plus récente. Il n'y a pas de fonction « dernière » : triez dans l'autre sens.

1. Ajoutez un nœud computeRelative depuis le même jeu chargé.
2. Partitionnez par opportunité et triez par date d'instantané, **décroissante**. La plus récente est maintenant première de son groupe.
3. Ajoutez un champ DupFlag. Il prend le nom d'opportunité de la ligne précédente, avec « N/A » par défaut.
4. La plus récente n'a rien avant elle : elle reçoit « N/A ». Toute ligne plus ancienne reçoit un nom.
5. Ajoutez un nœud filter avec `DupFlag:EQ:N/A`.
6. Enregistrez le résultat dans un nouveau jeu.

Un jeu chargé peut alimenter deux branches. Inutile de le recharger.

Le filtre a sa propre syntaxe courte sans guillemets. Majuscules et minuscules comptent. Si le résultat est vide, vérifiez cela d'abord.

Après l'exécution, ouvrez les deux jeux en tableau. Le premier a tous les mois. Le second doit avoir une ligne par opportunité.
