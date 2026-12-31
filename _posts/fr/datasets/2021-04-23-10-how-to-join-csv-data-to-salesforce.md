---
title: Joindre des données CSV à Salesforce dans une recette
nav: Ajouter des données CSV
description: Combinez un CSV importé avec votre jeu d'opportunités dans une nouvelle recette, gardez une ligne par opportunité et créez un nouveau jeu.
lang: fr
section: datasets
number: 10
slug: how-to-join-csv-data-to-salesforce
icon: file-plus-2
permalink: "/fr/datasets/how-to-join-csv-data-to-salesforce/"
video: "-0mp2mUjyVI"
start: 2335.9
end: 2576.8
moments:
- at: 2335
  label: Deux jeux, un seul but
- at: 2368
  label: Nouvelle recette ou réutilisée
- at: 2413
  label: Sélectionner les deux jeux
- at: 2501
  label: Garder Salesforce à gauche
- at: 2529
  label: Ajouter la sortie
questions:
- q: Comment combiner un fichier externe avec des données Salesforce ?
  a: Importez ou connectez le fichier, puis joignez-le aux données Salesforce dans une recette sur une clé commune, Salesforce à gauche. Un ID est une clé plus sûre qu'un nom.
- q: Après la jointure d'un CSV, des lignes n'ont pas de montant externe. Que vérifier ?
  a: 'Les clés qui ne correspondent pas exactement : espaces, majuscules, noms modifiés ou ID à 15 et 18 caractères. Nettoyez la clé dans la recette avant la jointure.'
---
Vous avez des opportunités de Salesforce et des montants de factures d'un CSV. Une courte recette les réunit.

1. Créez une recette et sélectionnez les deux jeux en entrée.
2. Mettez le jeu des opportunités à gauche, pour que chaque opportunité reste exactement une fois.
3. Joignez les données CSV par un lookup sur le champ commun.
4. Appliquez, ajoutez un nœud de sortie et donnez au nouveau jeu un nom clair.
5. Enregistrez et lancez.

Le résultat contient le montant Salesforce et le montant externe sur une ligne, prêts à comparer.

Il ne faut pas toujours une nouvelle recette. Une recette existante pourrait prendre le CSV en entrée de plus, et moins de recettes font moins à planifier et réparer.

Deux habitudes évitent des ennuis. Nommez les jeux pour les distinguer : des libellés presque identiques font choisir le mauvais. Et vérifiez la clé : les noms changent et se répètent, demandez à l'autre système l'ID Salesforce s'il peut le stocker.
