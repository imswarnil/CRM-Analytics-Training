---
title: Lire une liste à sélection multiple dans un jeu de données
nav: Listes à choix multiples
description: Marquez une liste à sélection multiple comme multivaleur et fixez son séparateur, pour que chaque choix soit compté et non le texte entier.
lang: fr
section: multi-value-fields
number: 1
slug: how-to-read-a-multi-select-picklist
icon: list-checks
permalink: "/fr/multi-value-fields/how-to-read-a-multi-select-picklist/"
video: pjW57Q8pi70
start: 3.5
end: 101.6
moments:
- at: 3
  label: D'où viennent ces champs
- at: 43
  label: Modifier le champ dans le dataflow
- at: 77
  label: Fixer le séparateur
questions:
- q: Un graphique sur une sélection multiple montre des barres « Email;Phone ». Comment corriger ?
  a: Indiquez à CRM Analytics que le champ est multivaleur et donnez le séparateur, un point-virgule pour les listes Salesforce. Chaque choix devient alors une valeur.
- q: Pourquoi un graphique groupé sur un champ multivaleur peut-il dépasser le total ?
  a: Un enregistrement à deux choix est compté sous chacun. Chaque barre est juste, mais on ne peut pas les additionner.
snippets:
- title: Un champ multivaleur dans le nœud digest d'un dataflow
  lang: json
  code: |
    "Load_Accounts": {
      "action": "sfdcDigest",
      "parameters": {
        "object": "Account",
        "fields": [
          { "name": "Id" },
          { "name": "Name" },
          {
            "name": "Interests__c",
            "isMultiValue": true,
            "multiValueSeparator": ";"
          }
        ]
      }
    }
links:
- title: 'Salesforce Developers : champs multivaleurs en SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-multivalue.html
---
Certains champs contiennent plus d'une valeur dans un même enregistrement : une liste à sélection multiple, une liste de membres d'équipe ou une colonne CSV de noms séparés par des virgules.

Sans aide, CRM Analytics lit un tel champ comme un seul long texte. « Customer;Partner » devient une valeur à part, à côté de « Customer » et « Partner », et un filtre sur Customer rate cet enregistrement.

La correction se fait là où l'objet est lu, dans le dataflow :

1. Ouvrez le nœud digest de l'objet.
2. Allez aux champs sélectionnés et modifiez celui que vous voulez.
3. Marquez-le comme multivaleur.
4. Saisissez le séparateur. Pour les listes à sélection multiple Salesforce, c'est un point-virgule.

Un enregistrement à deux choix est alors trouvé sous les deux. Si un enregistrement dit « Customer » et un autre « Customer;Client », le compte pour Customer donne deux.

Le créateur simple de jeux de données n'a pas ce réglage : il faut l'éditeur de dataflow. Vérifiez le séparateur sur un vrai enregistrement, car un mauvais séparateur ne donne aucune erreur et les longs textes restent.
