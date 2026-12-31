---
title: Qu'est-ce qu'un bon R² sur des données métier ?
nav: Un bon R² ?
description: Une colonne texte comme la ville a aussi un R², et 19 % peut être utile. Voyez pourquoi les seuils des manuels ne valent pas pour les données métier.
lang: fr
section: statistics
number: 4
slug: what-is-a-good-r-squared
icon: gauge
permalink: "/fr/statistics/what-is-a-good-r-squared/"
video: HqbInfF2-18
start: 537.2
end: 647.1
moments:
- at: 537
  label: Transformer la ville en vrai ou faux
- at: 561
  label: Oublier les seuils des manuels
- at: 586
  label: À quoi ressemblent les valeurs
- at: 611
  label: Pourquoi 19 % aide quand même
questions:
- q: Comment une colonne texte entre-t-elle dans une régression ?
  a: Elle est transformée en indicateurs, un par valeur, avec 1 pour vrai et 0 pour faux. On appelle cela l'encodage one-hot ou dummy.
- q: Un modèle avec un R² de 0,25 vaut-il d'être déployé ?
  a: Peut-être. Comparez avec la façon dont on décide aujourd'hui. Si l'on devine, un modèle qui retire un quart de l'erreur quadratique est un vrai gain.
links:
- title: 'Einstein Discovery : mon modèle est-il vraiment bon ?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
La ville est du texte, comment peut-elle avoir un R² ? Einstein Discovery transforme chaque ville en indicateur vrai ou faux, stocké en 1 ou 0. Le calcul est ensuite le même qu'avec des nombres.

Beaucoup de cours enseignent des seuils fixes : plus de 60 % est bon, moins de 30 % est faible. Oubliez-les pour les données métier. Un laboratoire contrôle ses conditions. Un magasin ne contrôle ni la météo, ni l'actualité, ni l'humeur d'un client.

La vidéo montre des graphiques aux valeurs décroissantes. À 80 %, les points sont près de la droite. À 19 %, on verrait à peine une droite si personne ne la traçait. Pourtant, à 19 %, la colonne a retiré 19 % de l'erreur quadratique, et cela peut suffire pour mieux décider.

Quand des personnes font le choix, les valeurs basses sont normales. La ville à 35,3 % est ici un résultat fort.

Soyez plus prudent à l'autre bout. Si une colonne explique 95 % ou plus, vérifiez qu'elle n'est pas une autre forme du résultat, comme le chiffre d'affaires quand vous prédisez la quantité.
