---
title: Trouver les requêtes lentes avec Dashboard Inspector
description: Ouvrez Dashboard Inspector pour voir la durée de chaque requête et trouver la plus lente. Préparez aussi fichiers et clés, et testez avec de vrais volumes.
lang: fr
section: performance
number: 3
slug: how-to-find-slow-queries
nav: Dashboard Inspector
icon: scan-search
permalink: "/fr/performance/how-to-find-slow-queries/"
video: 7GnANeEAS60
start: 270.6
end: 366.2
moments:
- at: 270
  label: Trier les gros fichiers avant import
- at: 287
  label: Remplacer les clés composites
- at: 305
  label: Tester avec un grand jeu de données
- at: 319
  label: Ouvrir Dashboard Inspector
- at: 337
  label: Trouver la requête la plus lente
questions:
- q: Que montre Dashboard Inspector ?
  a: Les requêtes exécutées sur le tableau de bord et la durée de chacune. Il aide à choisir laquelle corriger en premier.
- q: Comment joindre deux jeux de données qui correspondent sur deux champs ?
  a: Vous pouvez utiliser les deux champs comme clés, mais sur de gros volumes mieux vaut les combiner en un champ texte de chaque côté et joindre dessus.
snippets:
- title: Une clé à partir de deux champs
  lang: saql
  code: '''AccountId'' + "-" + ''ProductCode''

    '
---
Ne devinez pas quel graphique est lent. Dashboard Inspector vous le dit.

1. Ouvrez le tableau de bord en mode affichage.
2. Ouvrez le menu et choisissez Dashboard Inspector.
3. Regardez la liste des requêtes et la durée de chacune.
4. Commencez par le plus grand chiffre. Simplifiez cette requête ou déplacez son travail dans la recette.
5. Rechargez et comparez.

Corrigez une requête à la fois, sinon vous ne saurez pas quel changement a aidé. Si le tableau de bord a des pages, vérifiez chacune, car vous ne voyez que celle qui est ouverte. Aujourd'hui, l'inspecteur propose aussi un contrôle de performance qui donne des conseils.

Trois autres conseils pour les gros volumes :

- **Gros fichiers :** triez les lignes sur les champs les plus filtrés, comme la région, le pays ou la date, avant l'import.
- **Jointures sur plusieurs champs :** construisez un champ clé de chaque côté et joignez dessus.
- **Testez tôt avec beaucoup de lignes.** Si le premier grand test a lieu en production, ce sont vos utilisateurs qui trouvent le problème.
