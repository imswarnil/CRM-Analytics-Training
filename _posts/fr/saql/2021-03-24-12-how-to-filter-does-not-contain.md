---
title: 'Filtre SAQL : ne contient pas'
description: Dans la vidéo, le menu a contains mais pas l'inverse. Réglez contains, ouvrez SAQL et mettez un point d'exclamation devant la condition pour l'inverser.
lang: fr
section: saql
number: 12
slug: how-to-filter-does-not-contain
nav: Ne contient pas
icon: ban
permalink: "/fr/saql/how-to-filter-does-not-contain/"
video: i0cy9wol9Oo
start: 529.0
end: 667.9
moments:
- at: 529
  label: Le filtre qui manque
- at: 575
  label: Commencer par contains
- at: 601
  label: L'inverser en SAQL
- at: 627
  label: Filtres null pour les mesures
questions:
- q: Comment exclure en SAQL toutes les étapes contenant « Closed » ?
  a: 'Mettez un point d''exclamation devant la condition entre parenthèses : !(''StageName'' matches "Closed").'
- q: L'opérateur matches est-il sensible aux majuscules ?
  a: Non. Il trouve le texte n'importe où dans la valeur, quelle que soit la casse. Il n'accepte ni caractères génériques ni recherche d'un seul caractère.
snippets:
- title: Tout sauf les correspondances
  lang: saql
  code: |
    q = load "accounts";
    q = filter q by !('Industry' matches "en");
    q = group q by 'Industry';
    q = foreach q generate 'Industry' as 'Industry', count() as 'count';
links:
- title: 'Guide SAQL : opérateurs de comparaison'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.html
---
Vous voulez tous les secteurs sauf ceux dont le nom contient « en ». Le menu de filtre de la vidéo a equals, does not equal et contains. Il n'a pas de « does not contain ».

Laissez le menu faire l'essentiel :

1. Ajoutez sur le secteur un filtre avec **contains** et votre texte.
2. Regardez d'abord le résultat. Vous ne devez voir que ce que vous voulez retirer, ici Energy et Engineering.
3. Passez en mode SAQL. Le filtre utilise le mot `matches`.
4. Mettez la condition entre parenthèses, précédée d'un point d'exclamation.
5. Exécutez la requête et revenez au graphique.

L'étape 2 vaut le temps passé. Les textes courts correspondent à plus de choses qu'on ne croit. « en » fait aussi partie de « Entertainment » et « Government ». Si vous inversez le filtre sans regarder, vous retirez des lignes dont personne ne remarquera l'absence avant longtemps.

Pour les nombres, pas besoin de SAQL. Le menu de filtre a déjà « is null » et « is not null ».
