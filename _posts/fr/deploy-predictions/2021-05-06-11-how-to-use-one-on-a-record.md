---
title: 'Utiliser une prédiction : prévoir, changer, enregistrer'
nav: L'utiliser sur une fiche
description: Un manager prévoit des lunettes de soleil pour août, obtient 497, change la promotion et voit 903. Enregistrer la fiche remplit aussi le champ.
lang: fr
section: deploy-predictions
number: 11
slug: how-to-use-one-on-a-record
icon: mouse-pointer-click
permalink: "/fr/deploy-predictions/how-to-use-one-on-a-record/"
video: yS1hQtdjGr4
start: 2110.3
end: 2254.9
moments:
- at: 2110
  label: Le champ stocké est encore vide
- at: 2130
  label: Enregistrer pour stocker le score
- at: 2155
  label: 'Meilleur exemple : une vente future'
- at: 2193
  label: Laisser la quantité vide
- at: 2205
  label: 497, avec les raisons
- at: 2229
  label: Passer la promotion à display
questions:
- q: La carte montre un score, mais le champ de prédiction de la fiche est vide. Pourquoi ?
  a: La carte calcule à l'ouverture de la page. Le champ est écrit à l'enregistrement de la fiche ou par un traitement de calcul, et aucun n'a encore eu lieu.
- q: Pourquoi un enregistrement terminé est-il un mauvais exemple de démonstration ?
  a: Son résultat est déjà connu, il n'y a plus rien à décider. Prenez une fiche ouverte ou nouvelle, où un changement peut encore agir.
---
Sur un vieil enregistrement, la carte montre 221. La quantité réelle est 120 : ce modèle n'est pas très précis. Le champ de prédiction est alors encore vide. Ouvrez la fiche en modification et enregistrez, même sans changement, et 221 est écrit dans le champ.

Mais une ancienne vente n'est pas le vrai usage. Le voici :

1. Une manager de Boston crée une fiche pour août prochain : lunettes de soleil, petite remise, sans promotion. La quantité reste vide.
2. La carte prédit 497 et montre les raisons. Boston et août aident.
3. Elle suggère une autre promotion, display.
4. La manager change la promotion et enregistre. La prédiction est maintenant 903, et le champ contient le même nombre.

L'utilisateur a donc un nombre, une raison et une action, sur la page où se fait le travail.

Dites aux utilisateurs que c'est une estimation. Le modèle a appris des ventes passées, et la promotion peut ne pas marcher aussi bien la fois suivante.
