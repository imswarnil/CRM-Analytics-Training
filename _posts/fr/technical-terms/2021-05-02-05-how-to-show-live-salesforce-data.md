---
title: Afficher des données Salesforce en direct avec une step SOQL
nav: Données en direct SOQL
description: 'Une step SOQL lit Salesforce directement : le tableau de bord montre les cases du jour avant le prochain traitement. Pour un ou deux chiffres seulement.'
lang: fr
section: technical-terms
number: 5
slug: how-to-show-live-salesforce-data
icon: zap
permalink: "/fr/technical-terms/how-to-show-live-salesforce-data/"
video: gIba679YfL0
start: 437.6
end: 506.2
moments:
- at: 437
  label: Pourquoi les chiffres peuvent dater
- at: 456
  label: Interroger Salesforce directement
- at: 480
  label: Surveiller la performance
questions:
- q: Un tableau de bord doit montrer les cases de la dernière heure. Le jeu s'actualise la nuit. Que proposez-vous ?
  a: Ajouter une step SOQL pour ce seul chiffre, qui lit Salesforce directement. Laisser le reste sur le jeu, car beaucoup de steps SOQL ralentissent le tableau de bord.
- q: Comment une step SOQL se comporte-t-elle avec le faceting ?
  a: Elle ne le prend pas en charge. Pour qu'un clic ailleurs filtre le résultat, il faut transmettre la sélection par un binding.
snippets:
- title: Compter les cases ouverts aujourd'hui
  lang: json
  code: |
    "CasesToday": {
      "type": "soql",
      "query": "SELECT count(Id) total FROM Case WHERE CreatedDate = TODAY",
      "strings": [],
      "numbers": ["total"],
      "groups": [],
      "selectMode": "none"
    }
links:
- title: 'Salesforce Developers : type de step soql'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-soql.html
---
Un jeu de données est une copie. Si le dernier traitement a tourné à minuit, un case ouvert ce matin n'y est pas. Pour la plupart des graphiques, ce n'est pas grave. Pour « les cases ouverts aujourd'hui pour ce compte », si.

Une **step SOQL** résout cela. Elle saute le jeu de données et interroge Salesforce directement à chaque chargement. La requête est écrite en SOQL, le langage des développeurs Salesforce, et se place dans le JSON du tableau de bord.

Sachez trois choses avant de l'utiliser :

- Chaque champ de la requête doit aussi être listé comme chaîne, nombre ou groupe.
- Le lecteur doit avoir accès à l'objet et à ses champs, et ne reçoit que les enregistrements que Salesforce l'autorise à voir.
- Elle n'applique pas le faceting avec les autres graphiques.

Elle fait aussi travailler le système en production et elle est plus lente qu'une requête sur un jeu. Une ou deux par tableau de bord, c'est bien. Si la plupart de vos graphiques ont besoin de données en direct, un rapport Salesforce est sans doute le meilleur outil.
