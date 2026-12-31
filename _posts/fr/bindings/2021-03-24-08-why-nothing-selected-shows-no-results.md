---
title: Pourquoi un binding n'affiche rien sans sélection
description: Avec asString, une sélection vide devient le mot null et le graphique est vide. Avec asObject, le filtre est ignoré. Vérifiez avec Show Details.
lang: fr
section: bindings
number: 8
slug: why-nothing-selected-shows-no-results
nav: Rien de sélectionné
icon: circle-dot
permalink: "/fr/bindings/why-nothing-selected-shows-no-results/"
video: cTMxqvR6Txc
start: 315.0
end: 614.8
moments:
- at: 315
  label: Trouver les bindings d'un tableau
- at: 362
  label: Show Details sur un widget
- at: 443
  label: cell et asString sans sélection
- at: 501
  label: cell et asObject sans sélection
- at: 552
  label: Deux lignes choisies, une utilisée
questions:
- q: Comment déboguer un binding sans ouvrir le JSON ?
  a: Ouvrez le menu du widget et choisissez Show Details. Vous voyez la requête d'origine avec le binding et la requête après remplissage.
- q: Deux barres sont sélectionnées mais le graphique n'en montre qu'une. Pourquoi ?
  a: Le binding utilise cell, qui renvoie une seule valeur. Utilisez column pour passer toutes les valeurs.
- q: Quelle ligne sélectionnée l'indice 0 vous donne-t-il ?
  a: La première dans l'ordre de la requête, pas celle que l'utilisateur a cliquée en premier.
snippets:
- title: Un filtre ignoré quand rien n'est sélectionné
  lang: json
  code: |
    "filters": [
      [
        "OpportunityId",
        "{{column(Table_1.selection, [\"OpportunityId\"]).asObject()}}",
        "in"
      ]
    ]
---
Deux bindings presque identiques se comportent différemment avant le premier clic.

Avec `cell(...).asString()` sans sélection, la requête cherche un enregistrement dont l'ID est le mot « null ». Il n'y en a pas, le widget dit donc qu'il n'a trouvé aucun résultat.

Avec `cell(...).asObject()`, le filtre reçoit une vraie valeur vide. Il n'est pas appliqué et toutes les lignes restent visibles. Pour la plupart des tableaux de bord, c'est ce que vous voulez.

Pas besoin de deviner. Ouvrez le menu du widget, choisissez **Show Details** puis la vue longue. Elle montre deux versions de la requête :

- l'originale, avec votre binding
- la finale, avec les valeurs remplies

Comparez-les après chaque clic.

Si deux lignes sont sélectionnées, l'indice 0 n'en renvoie qu'une. Il suit l'ordre de tri de la requête : l'ordre de vos clics ne change rien.

Testez chaque binding trois fois : sans sélection, avec une et avec deux.
