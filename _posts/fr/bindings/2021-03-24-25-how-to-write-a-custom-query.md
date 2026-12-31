---
title: Requête personnalisée pour une bascule
description: 'Créez une requête dont chaque choix porte un champ, une mesure et un nom de tri. L''éditeur les lit du jeu : vous ne tapez pas les noms API.'
lang: fr
section: bindings
number: 25
slug: how-to-write-a-custom-query
nav: Colonnes personnalisées
icon: list-checks
permalink: "/fr/bindings/how-to-write-a-custom-query/"
video: "-PB3oVmmQy8"
start: 257.2
end: 668.2
moments:
- at: 257
  label: Ajouter une bascule et un graphique
- at: 319
  label: Construire le graphique piloté
- at: 370
  label: Créer la requête personnalisée
- at: 441
  label: Une colonne pour le regroupement
- at: 495
  label: Une colonne pour la mesure
- at: 535
  label: Une colonne pour le tri
- at: 608
  label: Rendre la sélection obligatoire
questions:
- q: Qu'est-ce qu'une requête personnalisée dans CRM Analytics ?
  a: Une requête dont vous définissez les lignes, sans jeu de données. Elle alimente en général une bascule ou une liste, et ses valeurs vont à d'autres requêtes par bindings. On l'appelait step statique.
- q: Pourquoi la requête personnalisée a-t-elle besoin d'une colonne de tri ?
  a: Le tri utilise le nom de la mesure, comme sum_Amount. Quand la mesure change, l'ancien nom n'est plus dans la requête et le tri doit changer aussi.
snippets:
- title: Ce que chaque choix doit porter
  lang: text
  code: |
    display            group_by       measure        sort_by
    Opportunity view   Name           sum of Amount  sum_Amount
    Account view       Account.Name   count of rows  count
---
L'éditeur avancé évite beaucoup de saisie. Cet exemple a deux choix, « Opportunity view » et « Account view », et chacun change le regroupement, la mesure et le tri d'un graphique.

1. Ajoutez une bascule et un graphique. Construisez d'abord le graphique : somme du montant par nom d'opportunité, du plus grand au plus petit.
2. Cliquez sur la bascule et revenez à la liste des jeux. En bas, choisissez **Create Custom Query**.
3. Saisissez les deux libellés dans la colonne d'affichage.
4. Ajoutez une colonne de type dimension, nommez-la `group_by` et choisissez les champs dans le jeu.
5. Ajoutez une colonne de type mesure : somme du montant pour le premier choix, nombre de lignes pour le second.
6. Ajoutez une colonne texte `sort_by` avec `sum_Amount` et `count`.
7. Mettez la requête en sélection unique, obligatoire.

Les étapes 4 et 5 sont le grand gain. L'éditeur prend les noms API dans le jeu : pas de faute possible. La colonne de tri est du texte libre : vérifiez-la vous-même.
