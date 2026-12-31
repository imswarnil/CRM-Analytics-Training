---
title: Ajouter une carte des États américains à un tableau de bord
nav: Carte des États US
description: Créez requête et graphique d'un coup, passez des barres à une carte, remplacez World Countries par US States et activez le zoom automatique.
lang: fr
section: dashboards
number: 7
slug: how-to-add-a-us-state-map
icon: map-pinned
permalink: "/fr/dashboards/how-to-add-a-us-state-map/"
video: pBkGxhKw5p4
start: 1150.0
end: 1318.2
moments:
- at: 1150
  label: La façon habituelle d'ajouter
- at: 1184
  label: Deux étapes en un clic
- at: 1196
  label: Somme par État de facturation
- at: 1224
  label: Trouver le graphique carte
- at: 1250
  label: Passer la carte aux États US
- at: 1291
  label: Thème, fond et légende
questions:
- q: Votre carte des États américains reste vide. Que vérifier ?
  a: 'Le type de carte. Elle démarre sur les pays du monde : réglez-la sur US states. Puis vérifiez les valeurs du champ État.'
- q: Quelle est la voie rapide pour ajouter un graphique ?
  a: Faites glisser un widget graphique et cliquez sur le bouton au centre. Vous construisez la requête là, et elle est reliée au widget quand vous appuyez sur Done.
---
La plupart du temps, vous ne créez pas la requête d'abord. Faites glisser un widget graphique sur le canevas et cliquez sur le bouton au milieu. L'éditeur de requêtes s'ouvre.

Pour une carte des montants par État :

1. Nommez la requête « Amount by state ».
2. Prenez la somme du montant, groupée par État de facturation.
3. Ouvrez la liste des graphiques. Les suggestions proposent peut-être déjà une carte, car les valeurs ressemblent à des États. Sinon, allez à la section des cartes.
4. Ouvrez les options de format et trouvez les réglages de carte. Passez le type de pays du monde à **US states**.
5. Activez **Auto Zoom** et appuyez sur Done.

Donnez ensuite au widget le même style que les autres : un titre, le thème sombre avec un fond sombre et pas de légende.

L'étape 4 est celle qu'on oublie. La carte du monde est le défaut : les États n'y trouvent pas de place et la carte semble cassée alors que la requête est juste.
