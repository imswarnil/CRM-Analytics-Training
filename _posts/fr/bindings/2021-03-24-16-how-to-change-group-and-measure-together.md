---
title: Changer groupe et mesure avec une seule bascule
description: Écrivez le binding des groupes, puis ajoutez une seconde valeur à la requête personnalisée pour qu'un clic change aussi la mesure de compte à somme.
lang: fr
section: bindings
number: 16
slug: how-to-change-group-and-measure-together
nav: Lier groupe et mesure
icon: chart-column
permalink: "/fr/bindings/how-to-change-group-and-measure-together/"
video: gGfPFYeHgh8
start: 562.8
end: 846.2
moments:
- at: 562
  label: Écrire le binding de groupe
- at: 634
  label: Fermer les crochets et tester
- at: 672
  label: Plusieurs valeurs par choix
- at: 698
  label: Une mesure comme valeur
- at: 754
  label: Lier la mesure
questions:
- q: Comment une bascule peut-elle changer le regroupement et la mesure ensemble ?
  a: Donnez à chaque choix de la requête personnalisée deux valeurs, le champ et la mesure. Liez les groupes à la première et les mesures à la seconde.
- q: Comment écrire un compte de lignes dans une mesure compacte ?
  a: Comme la paire count et étoile. Une somme est la paire sum et le nom API du champ.
snippets:
- title: Chaque choix porte un champ et une mesure
  lang: json
  code: |
    "values": [
      { "display": "Type", "value": "AccountId.Type", "measure": ["count", "*"] },
      { "display": "Industry", "value": "AccountId.Industry", "measure": ["sum", "Amount"] }
    ]
- title: La requête avec les deux bindings
  lang: json
  code: |
    "query": {
      "measures": [
        "{{cell(Group_By_1.selection, 0, \"measure\").asObject()}}"
      ],
      "groups": "{{column(Group_By_1.selection, [\"value\"]).asObject()}}"
    }
links:
- title: Interactions de mesure
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
La bascule est prête et columnMap est vidé. Reliez-les maintenant.

**Le regroupement.** Dans la requête du graphique, remplacez le contenu de `groups` par un binding qui prend la colonne de valeurs de la requête personnalisée. `column` avec `asObject` renvoie une liste, il remplace donc aussi les crochets.

**La mesure.** Un choix peut porter plusieurs valeurs. Ajoutez dans le JSON une seconde clé à chaque choix, par exemple `measure`, et stockez-y la paire fonction et champ. Liez ensuite `measures` à cette clé. Maintenant « Type » montre un compte de lignes et « Industry » la somme des montants.

Testez après le premier binding, avant d'écrire le second. Si vous ajoutez les deux d'un coup et que le graphique échoue, vous ne saurez pas lequel est faux.

Dans le JSON, chaque guillemet double d'un binding doit être précédé d'une barre oblique inverse. C'est l'erreur la plus fréquente. Copiez un binding qui marche et changez les noms.
