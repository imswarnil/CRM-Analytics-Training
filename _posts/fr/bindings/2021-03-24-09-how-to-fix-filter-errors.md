---
title: 'Corriger les erreurs de filtre : column, row, asObject, asString'
description: Un filtre compact veut une liste simple. Voyez pourquoi column avec asObject marche, row donne une erreur et asString ne renvoie rien en silence.
lang: fr
section: bindings
number: 9
slug: how-to-fix-filter-errors
nav: Erreurs column et row
icon: triangle-alert
permalink: "/fr/bindings/how-to-fix-filter-errors/"
video: cTMxqvR6Txc
start: 615.9
end: 842.2
moments:
- at: 615
  label: column avec asObject marche
- at: 634
  label: Ce qu'attend le filtre
- at: 663
  label: 'row avec asObject : erreur'
- at: 707
  label: 'column avec asString : rien'
- at: 796
  label: 'row avec asString : rien'
questions:
- q: Quel binding pour un filtre à plusieurs valeurs dans une requête compacte ?
  a: column avec asObject. Il renvoie une liste simple, ce qu'attend l'opérateur in.
- q: Un binding ne donne aucune erreur, mais le graphique est toujours vide. Que se passe-t-il ?
  a: La liste a sans doute été transformée en texte avec asString. Le filtre cherche alors ce texte, crochets et guillemets compris, et ne trouve rien.
- q: Quels sont les deux types d'erreurs de binding ?
  a: 'Les erreurs de validation viennent d''une mauvaise syntaxe, comme des guillemets non échappés. Les erreurs d''exécution surviennent pendant l''exécution : colonne manquante ou mauvaise forme des données.'
snippets:
- title: Bon et mauvais pour un filtre compact
  lang: js
  code: |
    // works: one list
    column(Table_1.selection, ["OpportunityId"]).asObject()

    // error: a list inside a list
    row(Table_1.selection, [], ["OpportunityId"]).asObject()

    // no error, but no rows: the list became text
    column(Table_1.selection, ["OpportunityId"]).asString()
links:
- title: Erreurs d'interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
Le filtre d'une requête compacte prend une liste de valeurs. Le tableau de bord d'exercice essaie quatre combinaisons.

- **column + asObject** marche. Trois lignes sélectionnées donnent une liste de trois ID.
- **row + asObject** donne une erreur dès le clic. Le résultat est une liste dans une liste, un crochet de trop.
- **column + asString** ne donne ni erreur ni ligne. La liste devient un seul texte, crochets et guillemets compris, et aucun enregistrement n'a cet ID.
- **row + asString** finit de la même façon.

Les cas silencieux coûtent le plus de temps, car le tableau de bord semble sain. Quand un graphique est vide, ouvrez Show Details et regardez la valeur dans la requête finale. Si vous voyez des barres obliques inverses devant les guillemets, une liste a été transformée en texte.

La règle des filtres compacts est courte : `column` pour les valeurs, `asObject` pour la forme.
