---
title: 'Niveau de détail : ce que représente une ligne'
nav: Le niveau de détail
description: Le niveau de détail (grain) est ce que représente une ligne du jeu. Apprenez à le choisir, le garder avec des lookups et le tester par deux comptes.
lang: fr
section: datasets
number: 11
slug: what-one-row-stands-for
icon: scan-search
permalink: "/fr/datasets/what-one-row-stands-for/"
video: y75FIZalPHU
start: 97.7
end: 419.8
moments:
- at: 97
  label: De quoi parle le jeu
- at: 164
  label: Une ligne, une opportunité
- at: 204
  label: 1 000 lignes entrent, 1 000 sortent
- at: 286
  label: Trouver le détail d'un jeu inconnu
- at: 350
  label: Le vérifier dans une lentille
questions:
- q: Qu'est-ce que le niveau de détail d'un jeu de données ?
  a: C'est ce que représente une ligne, par exemple une opportunité ou un produit d'opportunité. Il décide quels comptes et sommes sont fiables.
- q: On vous donne un jeu sans documentation. Comment trouver son niveau de détail ?
  a: Comparez le nombre de lignes au compte unique de l'ID supposé. S'ils sont égaux et qu'aucun ID n'est vide, c'est cet ID. S'il y a plus de lignes que d'ID, des lignes se répètent.
snippets:
- title: Comparer lignes et ID d'opportunité uniques
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by all;
    q = foreach q generate count() as 'Rows', unique('Id') as 'Unique_Ids';
---
Le niveau de détail répond à une question : qu'est-ce qu'une ligne ici ? Dans un jeu d'opportunités, c'est une opportunité. Dans un jeu de cases, un case.

Vous le fixez en choisissant l'objet racine. Les lookups le conservent. Si 1 000 opportunités entrent et que vous cherchez leur compte et leur propriétaire, 1 000 lignes sortent, seulement plus larges. Ajoutez les champs parents nécessaires pour relier des jeux plus tard.

Quand on vous confie un jeu sans notes, testez-le :

1. Ouvrez-le dans une lentille et lisez le nombre de lignes.
2. Changez la mesure en compte unique de l'ID supposé.
3. Comparez les deux nombres.

Si les deux disent 674, chaque ligne est une opportunité distincte et la somme du montant est fiable. S'il y a plus de lignes que d'ID, des opportunités apparaissent plusieurs fois et la somme est trop haute.

Écrivez le niveau de détail dans la description du jeu. C'est la première chose que demandera la personne suivante.
