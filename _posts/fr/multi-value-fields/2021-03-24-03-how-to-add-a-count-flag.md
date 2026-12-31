---
title: Ajouter un indicateur de comptage aux cases dans un dataflow
nav: Ajouter un indicateur
description: Donnez à chaque case un champ de valeur 1. Quand les cases remontent sur leur compte, la somme de ces 1 est le nombre de cases.
lang: fr
section: multi-value-fields
number: 3
slug: how-to-add-a-count-flag
icon: list-plus
permalink: "/fr/multi-value-fields/how-to-add-a-count-flag/"
video: pjW57Q8pi70
start: 278.6
end: 463.5
moments:
- at: 278
  label: 'Le but : les cases par compte'
- at: 319
  label: Charger les comptes et les cases
- at: 361
  label: Ajouter un compute expression
- at: 402
  label: Pourquoi la valeur est toujours 1
- at: 444
  label: Échelle, défaut et enregistrement
questions:
- q: Comment compter des enregistrements enfants si un lookup ne fait qu'additionner ?
  a: Ajoutez à chaque ligne enfant un champ numérique valant 1. La somme des 1 donne le nombre de lignes.
- q: Quelle différence entre computeExpression et computeRelative dans un dataflow ?
  a: computeExpression travaille sur les champs d'une ligne. computeRelative peut regarder d'autres lignes du même groupe, par exemple la valeur précédente.
snippets:
- title: L'indicateur en nœud de dataflow
  lang: json
  code: |
    "Add_Case_Count": {
      "action": "computeExpression",
      "parameters": {
        "source": "Load_Cases",
        "mergeWithSource": true,
        "computedFields": [
          {
            "name": "CaseCount",
            "label": "Case Count",
            "type": "Numeric",
            "precision": 18,
            "scale": 0,
            "defaultValue": "1",
            "saqlExpression": "1"
          }
        ]
      }
    }
---
Le but est un jeu de données de comptes où chaque compte sait combien de cases (requêtes de service) il a. Le lookup sait additionner mais pas compter : donnons-lui d'abord quelque chose à additionner.

1. Créez un nouveau dataflow.
2. Ajoutez un nœud **edgemart** qui charge le jeu Accounts, et un second pour Cases. Tous deux viennent de l'application Sales Analytics. Cherchez par nom API, qui peut différer du libellé.
3. Ajoutez un nœud **computeExpression** avec les cases comme source.
4. Ajoutez un champ numérique, par exemple `CaseCount`, avec l'expression `1`.
5. Mettez l'échelle à 0 et la valeur par défaut à 1, puis enregistrez.

Chaque ligne de case porte désormais un 1. Si le compte A1 a trois cases, trois 1 se retrouveront sur A1 et feront trois.

Dans une recette, vous faites de même avec un champ formule, ou vous vous passez de l'indicateur avec un nœud **Aggregate** qui compte les lignes par compte.
