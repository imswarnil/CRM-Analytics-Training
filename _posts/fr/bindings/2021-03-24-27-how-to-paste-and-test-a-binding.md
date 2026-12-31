---
title: Coller un binding dans la requête d'un graphique et tester
description: Copiez le binding dans les groupes du graphique, ajoutez les guillemets, videz columnMap dans la requête et le widget, puis testez la bascule.
lang: fr
section: bindings
number: 27
slug: how-to-paste-and-test-a-binding
nav: Coller et tester
icon: clipboard-check
permalink: "/fr/bindings/how-to-paste-and-test-a-binding/"
video: "-PB3oVmmQy8"
start: 999.6
end: 1187.9
moments:
- at: 999
  label: Copier le binding
- at: 1013
  label: Remplacer le groupe, guillemets
- at: 1036
  label: columnMap dans la requête
- at: 1072
  label: columnMap dans le widget
- at: 1119
  label: Pourquoi les deux endroits
- at: 1171
  label: Tester la bascule
questions:
- q: Vous collez un binding et l'éditeur signale un JSON invalide. Qu'avez-vous oublié ?
  a: En général les guillemets doubles autour. Tout le binding doit être une valeur texte dans le JSON.
- q: Quand columnMap de la requête, et non du widget, compte-t-il ?
  a: Quand on supprime le graphique et qu'on refait glisser la requête sur la page. Le nouveau widget copie la carte de la requête.
snippets:
- title: Avant et après
  lang: json
  code: |
    "groups": ["Name"]

    "groups": "{{column(Static_1.selection, [\"group_by\"]).asObject()}}"
links:
- title: Interactions de groupe
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
L'éditeur écrit le binding, mais il reste à le placer au bon endroit.

1. Copiez le binding.
2. Dans la requête, trouvez `groups` et supprimez toute la valeur, crochets compris. Le binding renvoie déjà une liste.
3. Saisissez une paire de guillemets doubles et collez le binding entre eux. L'éditeur ne les ajoute pas.
4. Allez à `columnMap` dans la requête et remplacez son contenu par `null`.
5. Ouvrez la partie widget et faites de même.
6. Enregistrez, ouvrez l'aperçu et cliquez sur les deux choix.

Pour l'instant seul le regroupement change, la mesure reste la somme du montant. C'est voulu : un changement, un test.

Si le graphique affiche une erreur, regardez d'abord columnMap dans le widget. On vide facilement celui de la requête en oubliant l'autre. L'ancienne carte nomme encore un champ absent du résultat.
