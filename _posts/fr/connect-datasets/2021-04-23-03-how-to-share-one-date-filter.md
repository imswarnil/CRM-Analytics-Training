---
title: Un seul filtre de date pour deux jeux de données
description: Un widget de date ne filtre que son jeu de données. Reliez les champs de date des deux jeux et vérifiez que les chiffres changent au choix d'un trimestre.
lang: fr
section: connect-datasets
number: 3
slug: how-to-share-one-date-filter
nav: Relier un filtre de date
icon: calendar-range
permalink: "/fr/connect-datasets/how-to-share-one-date-filter/"
video: ohWr_sTvH3c
start: 365.1
end: 522.0
moments:
- at: 365
  label: Choisir le jeu qui mène
- at: 392
  label: Ajouter un widget de date de clôture
- at: 438
  label: Le second jeu ignore la date
- at: 466
  label: Relier les deux champs de date
- at: 486
  label: Tester sur le trimestre en cours
questions:
- q: Pourquoi tester un filtre de date sur chaque graphique ?
  a: Un graphique d'un jeu non relié garde ses anciens chiffres sans avertir. L'utilisateur compare alors un trimestre avec tout l'historique sans le savoir.
- q: Deux jeux ont des dates différentes, clôture et création. Faut-il les relier ?
  a: Seulement si le métier convient qu'elles signifient la même chose ici. Cela marche techniquement, mais les graphiques comptent alors des événements différents sur la même période.
---
Décidez d'abord quel jeu de données mène. Ce tableau de bord parle des opportunités, et le graphique des produits n'ajoute que du détail. Les filtres sont donc construits sur le jeu des opportunités et transmis aux produits.

1. Faites glisser un widget de date. Choisissez le jeu des opportunités, pas celui des produits, et le champ de date de clôture.
2. En mode affichage, choisissez une période et observez un chiffre du graphique des produits. Dans l'exemple il reste à 353 : la date ne l'atteint pas.
3. Revenez en mode édition et ouvrez **Connect Data Sources**.
4. Créez une connexion pour la date de clôture : le champ de date du premier jeu, puis celui du second.
5. Enregistrez et testez sur le trimestre en cours. Le chiffre tombe à 51.

Les dates causent le plus de soucis, car l'erreur se voit mal. Le graphique des produits semble correct, mais il affiche toutes les années à côté d'un seul trimestre d'opportunités. Notez un chiffre avant de filtrer, puis vérifiez qu'il change.
