---
title: Vérifier le résultat d'un lookup multivaleur
nav: Vérifier le résultat
description: 'Ouvrez le jeu dans une lentille : une ligne par compte, la somme du nombre de cases et un filtre par numéro. Ne groupez pas sur le champ.'
lang: fr
section: recipes
number: 20
slug: how-to-check-a-multi-value-lookup
icon: scan-search
permalink: "/fr/recipes/how-to-check-a-multi-value-lookup/"
video: r3jIhCy0wcw
start: 799.2
end: 1017.3
moments:
- at: 799
  label: Jointure, lookup et multivaleur
- at: 838
  label: Le texte est listé, les nombres ajoutés
- at: 865
  label: Une ligne par compte
- at: 892
  label: Additionner le compteur
- at: 917
  label: Grouper par numéro, pour tester
- at: 966
  label: Bons et mauvais usages
questions:
- q: Comment prouver qu'un lookup multivaleur n'a pas changé le niveau de détail ?
  a: Comparez le nombre de lignes avant et après. Puis groupez par ID de compte et vérifiez que chaque compte a toujours une ligne.
- q: Sur un tableau de bord, faut-il grouper ou filtrer un champ multivaleur ?
  a: Filtrer. Choisir un numéro de case trouve vite son compte. Grouper par ce champ sur un tableau en service est lent.
---
Ouvrez le jeu dans une lentille et faites trois contrôles.

1. **Lignes.** Comptez-les. Le nombre doit égaler celui des comptes, ici 1 001. Plus de lignes : la jointure a répété.
2. **Compteur.** Additionnez le compteur de cases par compte. Il affiche cinq cases pour un compte qui garde une seule ligne.
3. **Liste.** Groupez par numéro de case une fois, en test. Vous voyez les cinq numéros du compte.

Ce que fait le lookup dépend du type de champ. Les nombres sont additionnés. Le texte devient une liste de valeurs. Laissez les dates de côté.

Sur un vrai tableau de bord, utilisez les parties peu coûteuses : compter les comptes, additionner le compteur, ou filtrer par un numéro pour trouver son compte. Ne groupez pas un graphique sur la liste. C'est lent, et chaque compte apparaît sous chacun de ses cases.

Un usage typique est un champ d'équipe, quand plusieurs personnes travaillent sur un enregistrement.
