---
title: 'Exercice Titanic : charger le CSV et vérifier les données'
nav: Charger les données
description: Chargez le CSV Titanic dans CRM Analytics, fixez les bons types de champs et vérifiez que les deux résultats ont assez de lignes.
lang: fr
section: einstein-discovery
number: 15
slug: how-to-load-the-titanic-data
icon: ship
permalink: "/fr/einstein-discovery/how-to-load-the-titanic-data/"
video: ihmdSFf7-6Y
start: 4.1
end: 340.7
moments:
- at: 4
  label: Obtenir le fichier Titanic
- at: 43
  label: Créer un jeu depuis le CSV
- at: 100
  label: Le résultat en texte
- at: 145
  label: Des nombres qui sont des étiquettes
- at: 240
  label: Explorer avant la story
- at: 268
  label: Le résultat est-il équilibré ?
questions:
- q: Pourquoi la classe 1, 2 ou 3 d'un passager doit-elle être une dimension ?
  a: C'est une étiquette. Additionner des classes ou en faire la moyenne ne veut rien dire. Pareil pour les codes postaux.
- q: Qu'est-ce qu'un jeu déséquilibré, et pourquoi est-ce un problème ?
  a: Un résultat est très rare, par exemple 10 lignes sur 887. Le modèle a peu à apprendre et peut sembler exact en prédisant toujours le résultat courant.
links:
- title: 'Stanford CS109 : jeu de données Titanic de 887 passagers'
  url: https://web.stanford.edu/class/archive/cs/cs109/cs109.1166/problem12.html
---
Cet exercice utilise une liste publique des passagers du Titanic. La question : qui avait le plus de chances de survivre ?

1. Dans Analytics Studio, créez un jeu et choisissez le fichier CSV.
2. Regardez **Survived**. Dans le fichier brut, c'est 0 ou 1. Changez-le d'abord en No et Yes dans le CSV, pour qu'il soit lu comme texte à deux valeurs.
3. Faites de **Pclass** une dimension. Les nombres 1, 2 et 3 sont des noms de classes.
4. Gardez le nombre de proches et le tarif en mesures.
5. Importez le fichier.

La vidéo fait aussi de l'âge une dimension. Vous pouvez le laisser en nombre : Einstein Discovery met alors les âges en tranches.

Explorez ensuite le jeu avant de construire. Groupez par Survived : 545 passagers sont morts et 342 ont survécu, les deux résultats ont donc assez de lignes. Regardez aussi genre et classe.

L'erreur courante est de se fier aux types suggérés à l'import. Il voit des chiffres et crée une mesure, même pour un code postal.
