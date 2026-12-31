---
title: 'Binding de résultat : filtrer du détail vers le parent'
description: La famille de produits n'existe que dans le jeu produits. Une requête cachée et un binding de résultat renvoient ses opportunités aux graphiques.
lang: fr
section: bindings
number: 20
slug: what-is-a-result-binding
nav: Binding de résultat
icon: waypoints
permalink: "/fr/bindings/what-is-a-result-binding/"
video: _PUHjhqmH9I
start: 0.5
end: 189.8
moments:
- at: 0
  label: Quand les connexions ne suffisent pas
- at: 57
  label: 'La famille : seulement les produits'
- at: 97
  label: La requête cachée comme pont
- at: 140
  label: La limite de 10 000 lignes
questions:
- q: Pourquoi Connect Data Sources ne transmet-il pas un clic sur une famille de produits aux opportunités ?
  a: 'Le jeu des opportunités n''a pas ce champ : rien à relier. Il faut un champ commun aux deux jeux, comme l''ID d''opportunité.'
- q: Quels sont les risques d'un binding de résultat ?
  a: 'Il ne passe que les lignes renvoyées par sa requête : une limite peut couper la liste sans avertir. Une très longue liste peut aussi faire échouer le filtre ou ralentir le tableau de bord.'
snippets:
- title: La requête cachée sur le jeu des produits
  lang: json
  code: |
    "Result_Step_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["count", "*"]],
        "groups": ["Opportunity.Name"],
        "limit": 10000
      }
    }
links:
- title: Lier des requêtes de jeux différents
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-different-datasets.html
---
Vous avez les opportunités dans un jeu et les produits dans un autre. Les relier sur le nom d'opportunité ou le secteur marche, car les deux jeux ont ces champs. La famille de produits est différente. Elle n'existe que côté produits.

Un binding de résultat construit un pont en deux parties :

1. Une requête cachée sur le jeu des produits, groupée par opportunité. Quand on clique sur « Accessories », le faceting ne laisse que les opportunités qui ont des accessoires.
2. Un filtre sur chaque graphique d'opportunités qui prend cette liste dans le résultat.

Le point faible est la taille de la liste. Plus de 10 000 valeurs ne marcheront pas. La limite de la requête cachée compte aussi : une requête du concepteur s'arrête en général à 2 000 lignes, relevez sa limite si la liste peut être plus longue.

Avant de le construire, demandez ce que veut l'utilisateur. Si la question porte vraiment sur les produits, un lien vers un tableau de bord produits est souvent la meilleure réponse.
