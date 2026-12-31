---
title: 'Les termes d''Einstein Discovery : petit glossaire'
nav: Glossaire
description: Sens simples de binning, variables, valeurs extrêmes, indicateurs forts, colinéarité, fuite de données, segments et état final.
lang: fr
section: einstein-discovery
number: 14
slug: terms-explained
icon: book-a
permalink: "/fr/einstein-discovery/terms-explained/"
video: 8j8znCSR_SU
start: 1793.9
end: 2089.6
moments:
- at: 1793
  label: Les mots de la préparation
- at: 1840
  label: Entrées, catégories et variables
- at: 1910
  label: Binning et niveau de détail
- at: 1943
  label: Valeurs extrêmes, indicateurs forts
- at: 1978
  label: Colinéarité et fuite
- at: 2020
  label: Les mots des prédictions
questions:
- q: Qu'est-ce que l'encodage one-hot, et faut-il le faire pour Einstein Discovery ?
  a: Il transforme chaque valeur d'une colonne texte en sa propre colonne oui ou non, utilisable par un modèle. Einstein Discovery le fait pour vous.
- q: Comment traiter les valeurs extrêmes avant un modèle ?
  a: 'Vérifiez d''abord si ce sont des erreurs. Trois affaires de 20 millions parmi des affaires sous 1 million tirent les moyennes : filtrez-les ou donnez-leur un modèle à part.'
- q: Qu'est-ce que l'association des champs au déploiement d'un modèle ?
  a: Relier chaque entrée du modèle à un champ Salesforce. Des entrées manquantes ou mal associées rendent le score moins exact.
links:
- title: 'Trailhead : faire connaissance avec Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
**Préparer les données**
- **Champ dérivé :** un champ que vous créez, comme une durée ou un indicateur.
- **Niveau de détail** (grain) : ce que représente une ligne.

**Construire**
- **Entrée et sortie :** les champs qui peuvent influencer, et le résultat à changer.
- **Variable catégorielle :** une colonne texte, appelée dimension dans CRM Analytics.
- **Variable** (feature) : une entrée du modèle. Pour une colonne texte, chaque valeur, comme une région, compte comme variable.
- **Binning :** mettre des nombres en tranches.
- **Valeur extrême** (outlier) : une valeur très loin des autres.
- **Indicateur fort :** un champ qui donne presque la réponse.
- **Colinéarité :** deux entrées disent presque la même chose, comme district et code postal.
- **Fuite de données** (data leakage) : une entrée contient des informations d'après l'événement.

**Utiliser**
- **Segment :** un groupe d'enregistrements avec son propre modèle.
- **État final** (terminal state) : le moment où le vrai résultat est connu, comme une affaire clôturée.

On confond souvent les deux derniers du deuxième groupe. La colinéarité rend les raisons difficiles à séparer. La fuite rend tout le modèle faux sur les nouveaux enregistrements.
