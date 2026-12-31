---
title: Ajouter des bascules pour ce trimestre et l'an dernier
nav: Bascules trimestre, année
description: Laissez passer de ce trimestre au même trimestre de l'an dernier. Construisez les requêtes de bascule, clonez-les et gardez tous les boutons.
lang: fr
section: dashboards
number: 11
slug: how-to-add-date-toggles
icon: toggle-left
permalink: "/fr/dashboards/how-to-add-date-toggles/"
video: 947dd51bXE4
start: 105.9
end: 369.4
moments:
- at: 105
  label: Bascules de périodes
- at: 132
  label: Créer d'abord la requête
- at: 186
  label: Masquer la valeur inutile
- at: 213
  label: La déposer sur un widget toggle
- at: 237
  label: Cloner la requête pour les années
- at: 320
  label: Empêcher les boutons de disparaître
- at: 345
  label: Retirer l'espace entre les cases
questions:
- q: Une bascule perd des boutons quand vous sélectionnez quelque chose. Comment corriger ?
  a: 'La requête de la bascule est filtrée par d''autres widgets. Désactivez l''application des filtres du faceting sur cette requête : tous les boutons restent.'
- q: Où calculer une valeur comme « même trimestre l'an dernier » ?
  a: Dans la recette, comme champ du jeu. La bascule l'utilise directement et tous les tableaux de bord partagent la même définition.
snippets:
- title: Les lignes derrière la bascule de trimestre
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'Custom_Quarter' in ["Current Quarter", "Last Year Same Quarter"];
    q = group q by 'Custom_Quarter';
    q = foreach q generate 'Custom_Quarter' as 'Custom_Quarter', count() as 'count';
links:
- title: 'Trailhead : ajouter des sélecteurs qui filtrent le tableau de bord'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
La recette a déjà marqué chaque ligne : trimestre en cours, même trimestre l'an dernier ou autre. Donnez maintenant des boutons aux utilisateurs.

1. Créez une requête « Quarter selection » et groupez-la sur ce champ.
2. Filtrez ce même champ pour écarter « other quarters ». Personne n'a besoin d'un bouton pour cela.
3. Faites glisser un widget toggle sur le canevas et déposez-y la requête.
4. Clonez la requête pour la bascule d'année. Changez le nom, le groupe et le filtre. Le filtre pointe encore sur le champ du trimestre : retirez-le et ajoutez-en un nouveau.

Essayez en aperçu. Vous verrez un problème : choisissez un trimestre et des boutons d'année disparaissent. Les deux bascules se filtrent entre elles.

Pour l'empêcher, ouvrez la requête de chaque bascule et désactivez l'application des filtres du faceting. La bascule filtre toujours les graphiques, mais rien ne la filtre.

Un conseil d'apparence : si les utilisateurs n'aiment pas les espaces entre widgets, mettez à zéro l'espacement des cases de la mise en page.
