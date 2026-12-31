---
title: 'Ligne de référence dynamique : requête cachée pour l''objectif'
description: 'Remplacez un objectif fixe de 5 millions par une moyenne en direct : une requête sur aucun widget, son ID et son champ, puis l''objectif dans le JSON.'
lang: fr
section: bindings
number: 17
slug: how-to-calculate-a-hidden-average
nav: Requête cachée d'objectif
icon: target
permalink: "/fr/bindings/how-to-calculate-a-hidden-average/"
video: gGfPFYeHgh8
start: 1132
end: 1402
moments:
- at: 1132
  label: Un objectif qui suit la sélection
- at: 1181
  label: Quel tableau de bord utiliser
- at: 1232
  label: Créer la requête de moyenne
- at: 1271
  label: Vérifier le nom de la mesure
- at: 1300
  label: Pourquoi un binding de résultat
- at: 1312
  label: Trouver la ligne dans le JSON
questions:
- q: Une requête n'est sur aucun widget. D'autres widgets peuvent-ils s'en servir ?
  a: Oui. Elle s'exécute avec le tableau de bord, et un binding de résultat peut utiliser ses lignes.
- q: Comment trouver le nom exact d'une mesure pour un binding ?
  a: Ouvrez la vue SAQL de la requête et regardez l'alias après as. La moyenne de Amount est en général avg_Amount.
snippets:
- title: La requête derrière l'objectif
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate avg('Amount') as 'avg_Amount';
    q = limit q 2000;
links:
- title: Définir la ligne de référence et son libellé
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
Une ligne de référence à valeur fixe dit la même chose pour tous les secteurs. Une meilleure ligne montre la moyenne de ce qui est sélectionné.

Il faut une requête qui la calcule :

1. Créez une requête sur le même jeu que le graphique. Le faceting la garde alors en phase avec les sélections.
2. Choisissez la moyenne du montant, sans regroupement. Elle renvoie une ligne.
3. Ouvrez sa vue SAQL et notez le nom de la mesure, comme `avg_Amount`.
4. Laissez la requête hors de la page. 

Personne ne peut cliquer sur une requête absente de la page : le binding doit donc utiliser `.result`.

Cherchez ensuite dans le JSON le texte de votre ligne de référence. Si vous l'avez ajoutée dans le widget du graphique, elle apparaît une fois, sous le widget. Si vous l'avez ajoutée en construisant la requête, elle apparaît aussi dans la requête. C'est celle sous le widget que voient les utilisateurs.

Aujourd'hui, on peut aussi créer une ligne de référence dynamique sans code.
