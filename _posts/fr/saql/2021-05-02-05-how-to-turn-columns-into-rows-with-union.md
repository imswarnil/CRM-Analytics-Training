---
title: 'Union SAQL : transformer deux colonnes en lignes'
description: Créez un flux par année avec les mêmes noms de champs et réunissez-les avec union. Le résultat a une colonne année utilisable sur tout graphique.
lang: fr
section: saql
number: 5
slug: how-to-turn-columns-into-rows-with-union
nav: Réunir avec union
icon: rows-3
permalink: "/fr/saql/how-to-turn-columns-into-rows-with-union/"
video: jBpda8PQX58
start: 775.1
end: 1098.3
moments:
- at: 775
  label: Comment la requête est construite
- at: 804
  label: Les flux et la limite
- at: 846
  label: 'Premier flux : l''an dernier'
- at: 915
  label: Exécuter après chaque changement
- at: 952
  label: 'Second flux : cette année'
- at: 993
  label: Les réunir avec union
- at: 1053
  label: Retour à un graphique
questions:
- q: Que fait union en SAQL ?
  a: Il met les lignes de deux flux ou plus les unes sous les autres. Les flux doivent avoir les mêmes noms de champs et la même structure.
- q: Quel flux une requête SAQL affiche-t-elle ?
  a: Le dernier. Les flux au-dessus ne sont que des étapes, ce qui aide à tester la requête partie par partie.
- q: Quelle différence entre union et cogroup ?
  a: Union ajoute des lignes les unes sous les autres. Cogroup fait correspondre les groupes de deux flux sur un champ commun et met leurs valeurs côte à côte.
snippets:
- title: Deux flux, un résultat
  lang: saql
  code: |
    q = load "opportunities";
    a = filter q by 'CloseDate_Year' == "2018";
    b = filter q by 'CloseDate_Year' == "2019";
    result = group a by all, b by all;
    result = foreach result generate sum(a.'Amount') as 'last_year', sum(b.'Amount') as 'this_year';
    f1 = foreach result generate "2018" as 'my_year', 'last_year' as 'my_amount';
    f2 = foreach result generate "2019" as 'my_year', 'this_year' as 'my_amount';
    final = union f1, f2;
    final = limit final 2000;
links:
- title: 'Guide SAQL : union'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-union.html
---
La requête renvoie déjà une ligne avec l'an dernier et cette année. Construisez maintenant un petit flux par année.

1. Le premier flux prend l'an dernier. Il crée un champ texte pour l'année et un champ pour le montant.
2. Le second fait pareil pour cette année, avec exactement les deux mêmes noms de champs.
3. `union` met l'un sous l'autre.
4. Une limite à la fin agit sur le flux final.

Les valeurs texte vont entre guillemets doubles. Les noms de champs entre guillemets simples. Les mélanger donne une erreur.

Exécutez la requête après chaque nouvelle ligne. SAQL n'affiche que le dernier flux : vous voyez chaque partie au fur et à mesure. Dans la vidéo, un mauvais nom de flux dans la ligne de limite ramène l'ancien résultat. Vérifiez cela d'abord quand un changement semble sans effet.

Avant de choisir Done, passez du tableau à un type de graphique. Les changements ultérieurs des filtres devront se faire dans le texte SAQL.
