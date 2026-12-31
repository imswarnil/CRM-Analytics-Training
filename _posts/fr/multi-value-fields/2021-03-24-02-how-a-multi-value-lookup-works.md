---
title: Comment un lookup multivaleur ajoute des données enfants
nav: Son fonctionnement
description: 'Un lookup multivaleur remonte les enregistrements enfants au parent : les nombres s''additionnent, le texte devient une liste. Voyez quels champs prendre.'
lang: fr
section: multi-value-fields
number: 2
slug: how-a-multi-value-lookup-works
icon: combine
permalink: "/fr/multi-value-fields/how-a-multi-value-lookup-works/"
video: pjW57Q8pi70
start: 103.5
end: 278.8
moments:
- at: 103
  label: Remonter le détail à un niveau supérieur
- at: 148
  label: Plusieurs lignes en une
- at: 164
  label: Texte listé, nombres additionnés
- at: 222
  label: Les champs trompeurs
- at: 250
  label: Quand l'utiliser
questions:
- q: Qu'arrive-t-il aux nombres et au texte dans un lookup multivaleur ?
  a: Les nombres des lignes correspondantes sont additionnés en une valeur. Les textes sont gardés ensemble dans un champ multivaleur.
- q: Pourquoi ne pas remonter un prix unitaire par un lookup multivaleur ?
  a: Les prix de tous les produits seraient additionnés, et cette somme n'a aucun sens. Ne prenez que des nombres additionnables, comme le montant ou la quantité.
links:
- title: 'Salesforce Developers : limiter les champs multivaleurs'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-performance-multivalue-fields.html
---
Un lookup normal remonte. Vous partez des produits, le détail, et ajoutez des champs de l'opportunité, le parent. Un lookup multivaleur va dans l'autre sens : vous partez de l'opportunité et ajoutez quelque chose de ses produits.

Une opportunité peut avoir plusieurs produits, donc plusieurs lignes doivent n'en faire qu'une. Voici ce qui se passe :

- **Les nombres s'additionnent.** Trois montants de produits deviennent un total.
- **Le texte est rassemblé.** Trois noms de produits deviennent un champ à trois valeurs.
- **Les dates** ne donnent rien d'utile : laissez-les de côté.

Vous gardez une ligne par opportunité et gagnez un total venu d'en bas. Cela vous évite souvent un second jeu de données sur le tableau de bord.

Choisissez les nombres avec soin. Le montant total a du sens. Le prix unitaire non, car trois prix additionnés ne décrivent rien, et pourtant cela ressemble à un vrai nombre dans le jeu de données.

N'utilisez le texte rassemblé que pour filtrer. Le conseil de Salesforce est de ne pas grouper sur un champ multivaleur, car c'est lent et le résultat n'est pas défini.
