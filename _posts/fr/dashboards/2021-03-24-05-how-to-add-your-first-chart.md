---
title: Créer une requête et l'ajouter à un widget graphique
nav: La requête, puis le graphique
description: 'Construisez un graphique à la méthode lente une fois : créez la requête, nommez-la, triez-la, puis posez-la sur un widget. On voit le lien entre les deux.'
lang: fr
section: dashboards
number: 5
slug: how-to-add-your-first-chart
icon: chart-bar
permalink: "/fr/dashboards/how-to-add-your-first-chart/"
video: pBkGxhKw5p4
start: 832.3
end: 1006.5
moments:
- at: 832
  label: Pourquoi la méthode lente une fois
- at: 858
  label: Créer et nommer la requête
- at: 890
  label: Mesure, groupe et tri
- at: 929
  label: Faire glisser un widget graphique
- at: 942
  label: Déposer la requête sur le widget
- at: 981
  label: Comment il réagit aux autres widgets
questions:
- q: Deux graphiques doivent montrer les mêmes chiffres sous des formes différentes. Créez-vous deux requêtes ?
  a: Non. Créez une requête et utilisez-la dans les deux widgets. Moins de chargement et un seul endroit à modifier.
- q: Pourquoi nommer soi-même chaque requête ?
  a: Un vrai tableau de bord en a des dizaines. Un nom clair dit ce que fait une requête quand vous la modifiez, la reliez ou écrivez un binding.
snippets:
- title: Montant par opportunité, le plus grand d'abord
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
---
Il existe une façon plus rapide d'ajouter un graphique, mais faites-le en deux temps une fois. Vous comprendrez mieux tous les tableaux de bord ensuite.

**La requête**

1. Cliquez sur le canevas et créez une requête sur votre jeu.
2. Donnez-lui un nom qui dit ce qu'elle fait, comme « Amount by opportunity ».
3. Prenez la somme du montant comme mesure et le nom d'opportunité comme groupe.
4. Triez du plus grand au plus petit et appuyez sur Done.

**Le widget**

1. Faites glisser un widget graphique sur le canevas. Il est vide.
2. Faites glisser la requête sur le widget. Les barres apparaissent.

Sélectionnez maintenant le widget et regardez les réglages de sa requête. Ils décident trois choses : si les filtres globaux s'appliquent, si elle échange des sélections avec d'autres widgets, et si l'on peut sélectionner une ou plusieurs barres.

Quand un graphique ne réagit pas comme prévu, vérifiez-les d'abord.
