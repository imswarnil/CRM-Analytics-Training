---
title: Pourquoi mon tableau de bord CRM Analytics est-il lent ?
description: Trop de requêtes, de bindings et de filtres de liste ralentissent un tableau de bord. Voyez ce qui s'exécute à l'ouverture et cinq changements pour l'accélérer.
lang: fr
section: performance
number: 1
slug: why-is-my-dashboard-slow
nav: Pourquoi c'est lent
icon: gauge
permalink: "/fr/performance/why-is-my-dashboard-slow/"
video: 7GnANeEAS60
start: 29.5
end: 168.2
moments:
- at: 29
  label: Ce qui s'exécute à l'ouverture
- at: 67
  label: Réseau, ordinateur et navigateur
- at: 104
  label: Utiliser moins de requêtes
- at: 122
  label: Diviser en pages
- at: 136
  label: Filtres de liste avec valeur initiale
- at: 155
  label: Filtres globaux avant les bindings
questions:
- q: Un tableau de bord met 20 secondes à s'ouvrir. Que changer en premier ?
  a: 'Trouvez les requêtes les plus lentes, puis réduisez leur nombre : fusionnez celles qui ne diffèrent que par la mesure, déplacez des graphiques sur d''autres pages et remplacez les bindings par le faceting ou des sources connectées.'
- q: Pourquoi les pages accélèrent-elles un tableau de bord ?
  a: Seules les requêtes de la page affichée doivent s'exécuter. Les autres attendent que l'utilisateur ouvre leur page.
- q: Pourquoi les bindings peuvent-ils ralentir un tableau de bord ?
  a: 'Un binding a besoin du résultat d''une autre requête : les requêtes s''attendent et ne s''exécutent pas en parallèle.'
snippets:
- title: Une seule requête pour trois widgets de nombre
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate sum('Amount') as 'Total_Amount', avg('Amount') as 'Avg_Amount', count() as 'Deals';
links:
- title: 'Trailhead : techniques avancées de tableau de bord'
  url: https://trailhead.salesforce.com/content/learn/modules/advanced-dashboard-techniques
---
Quand un tableau de bord s'ouvre, beaucoup de choses se passent à la fois. Chaque graphique, chiffre et liste a une requête. Les bindings attendent le résultat d'autres requêtes. Les steps Apex appellent du code et attendent la réponse. Un réseau lent ou un vieil ordinateur s'ajoute à cela.

Ces changements aident en général le plus :

1. **Partager les requêtes.** Pour afficher le montant total, le montant moyen et le nombre d'affaires, utilisez une requête à trois mesures et faites-la lire par trois widgets.
2. **Utiliser des pages.** Seule la page affichée a besoin de ses requêtes.
3. **Limiter les filtres de liste.** Chaque liste a besoin de sa requête. Une liste avec une valeur initiale fait attendre les autres sur cette valeur.
4. **Préférer les filtres globaux.** Ils réduisent les données avant que le reste ne commence.
5. **Éviter les bindings quand c'est possible.** Le faceting fonctionne dans un même jeu de données, et les sources connectées entre deux.

Ne jugez pas la vitesse sur votre seul portable. Demandez à un utilisateur d'ouvrir le tableau de bord sur son ordinateur et son réseau.
