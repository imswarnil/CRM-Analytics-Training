---
title: Prévoir, segmenter et pivoter dans une recette
nav: Prévoir, cluster, pivot
description: Au-delà des formules, une recette détecte le sentiment, comble les vides, prévoit une mesure, regroupe des lignes et pivote. À quoi sert chacun.
lang: fr
section: recipes
number: 22
slug: how-to-forecast-cluster-and-pivot
icon: sparkles
permalink: "/fr/recipes/how-to-forecast-cluster-and-pivot/"
video: 2wrjldh2BIE
start: 118.6
end: 259.1
moments:
- at: 118
  label: Sentiment et valeurs manquantes
- at: 148
  label: Prévoir en séries temporelles
- at: 176
  label: Regrouper les lignes semblables
- at: 201
  label: Pivot dans le nœud Aggregate
- at: 214
  label: Où en lire plus
questions:
- q: Que fait le pivot dans le nœud Aggregate ?
  a: Il transforme les valeurs d'un champ en colonnes. Par exemple, chaque région a sa colonne de somme du montant, avec toujours une ligne par mois.
- q: À quoi sert une transformation cluster ?
  a: 'Elle met les lignes semblables en groupes selon les colonnes choisies et écrit le groupe sur chaque ligne. Usage courant : des segments clients non définis d''avance.'
links:
- title: 'Salesforce Blogger : le clustering en trois étapes'
  url: https://www.salesforceblogger.com/2021/02/09/smart-elt-with-data-prep-clustering-in-three-steps/
---
Certaines transformations utilisent l'apprentissage automatique sans code.

- **Detect Sentiment** lit une colonne texte et la note, ou la marque positive, négative ou neutre. Anglais uniquement.
- **Predict Missing Values** comble les trous d'une colonne texte en regardant des colonnes liées.
- **Time Series Forecasting** ajoute des valeurs futures d'une mesure, comme les ventes du trimestre prochain. Il faut une date.
- **Cluster** rassemble les lignes semblables et écrit le groupe sur chacune. Utile pour trouver des segments.

**Pivot** est différent. C'est une option du nœud **Aggregate**, appelée **Group Columns**, qui transforme les valeurs d'un champ en colonnes. Jusqu'à deux champs. Choisissez des champs à peu de valeurs, car chacune ajoute des colonnes.

Dans la vidéo, les trois derniers sont encore en pilote. Tous sont devenus généralement disponibles en Summer '21 : plus besoin de les demander à Salesforce.

Marquez clairement les valeurs prédites, car une prévision est une supposition.
