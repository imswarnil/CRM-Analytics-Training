---
title: Lier la valeur et le libellé d'une ligne de référence
description: Un binding de résultat pour la valeur, un binding de sélection avec texte par défaut pour le libellé, puis réunissez-les et arrondissez le nombre.
lang: fr
section: bindings
number: 19
slug: how-to-make-a-dynamic-reference-line
nav: Lier valeur et libellé
icon: ruler
permalink: "/fr/bindings/how-to-make-a-dynamic-reference-line/"
video: gGfPFYeHgh8
start: 1312.2
end: 1854.0
moments:
- at: 1312
  label: Trouver la ligne de référence dans le JSON
- at: 1403
  label: Récupérer la syntaxe d'exemple
- at: 1489
  label: Lier la valeur
- at: 1562
  label: Vérifier l'ID et le nom du champ
- at: 1611
  label: Libellé du secteur sélectionné
- at: 1675
  label: Texte sans sélection
- at: 1727
  label: Deux bindings dans un libellé
- at: 1802
  label: Arrondir le nombre
questions:
- q: Une propriété de texte peut-elle contenir deux bindings ?
  a: Oui. Écrivez du texte normal et mettez chaque binding dans ses doubles accolades. Le texte final les réunit.
- q: Où arrondir un nombre qu'un binding affiche dans un texte ?
  a: Dans la requête source, par exemple avec round en SAQL. Le binding transmet la valeur telle quelle.
snippets:
- title: Une ligne de référence qui suit le tableau de bord
  lang: json
  code: |
    "referenceLines": [
      {
        "color": "#9271E8",
        "value": "{{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}",
        "label": "{{coalesce(cell(Amount_by_Industry_1.selection, 0, \"AccountId.Industry\"), \"All industries\").asString()}} average: {{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}"
      }
    ]
- title: Arrondir dans la requête cachée
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate round(avg('Amount'), 0) as 'avg_Amount';
links:
- title: Définir la ligne de référence et le libellé
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
La ligne a une valeur et un libellé, et les deux peuvent être liés.

**Trouver la ligne.** Cherchez dans le JSON le texte de votre ligne de référence. Si vous l'avez ajoutée dans le widget du graphique, elle apparaît une fois, sous le widget. Si vous l'avez ajoutée en construisant la requête, elle apparaît aussi dans la requête. C'est celle sous le widget que voient les utilisateurs.

**La valeur.** Prenez `avg_Amount` de la requête cachée avec `.result`. La ligne bouge maintenant quand on sélectionne un État.

**Le libellé.** Prenez le secteur du graphique sur lequel on clique, avec `.selection`. Sans sélection, `coalesce` écrit « All industries ».

**Les deux ensemble.** Le libellé est du texte simple, il peut donc contenir deux bindings avec un mot entre eux : le secteur, « average » et le montant.

Si le nombre a beaucoup de décimales, arrondissez-le dans la requête cachée. Aucun autre widget ne l'utilise : le changement est sans risque.

Deux noms causent la plupart des erreurs ici. L'ID de la requête finit souvent par `_1`, que vous n'avez pas saisi. Et la mesure est `avg_Amount`, pas le libellé du graphique.

Si le libellé manque après votre changement, le graphique n'a peut-être pas la place. Agrandissez le widget avant de chercher une erreur.
