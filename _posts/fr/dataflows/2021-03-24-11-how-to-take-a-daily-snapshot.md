---
title: Prendre un instantané quotidien d'un jeu avec un dataflow
description: Salesforce ne montre que les valeurs du jour. Un dataflow planifié à part ajoute le jeu quotidien à un jeu en tendance, pour suivre l'historique.
lang: fr
section: dataflows
number: 11
slug: how-to-take-a-daily-snapshot
nav: Instantanés quotidiens
icon: camera
permalink: "/fr/dataflows/how-to-take-a-daily-snapshot/"
video: RMf50gmKnng
start: 579.1
end: 926.1
moments:
- at: 579
  label: L'idée et l'option plus simple
- at: 624
  label: Pourquoi un dataflow à part
- at: 667
  label: 'Premier lancement : copier une fois'
- at: 771
  label: Charger le jeu en tendance
- at: 799
  label: Ajouter les lignes du jour
- at: 839
  label: Mettre à jour, planifier, sans lancer
- at: 909
  label: L'application modèle d'instantané
questions:
- q: Comment montrer le pipeline au premier jour de chaque mois ?
  a: Enregistrez un instantané du pipeline selon un calendrier, avec la date sur chaque ligne, et ajoutez-le à un jeu d'historique. Groupez ensuite le graphique par date d'instantané.
- q: Pourquoi séparer le dataflow d'instantané du principal ?
  a: Le principal peut tourner plusieurs fois par jour, et chaque exécution ajouterait une copie. Un dataflow à part ne tourne qu'au rythme voulu des instantanés.
- q: Quel risque surveiller avec des instantanés quotidiens ?
  a: Le nombre de lignes. 100 000 lignes copiées chaque jour font plus de 36 millions en un an. Ne gardez que les champs et lignes utiles, ou enregistrez chaque semaine.
links:
- title: 'Salesforce Ben : aperçu des transformations de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Un jeu de données est remplacé à chaque exécution : hier a disparu. Pour voir une tendance, il faut enregistrer une copie chaque jour.

**Le mettre en place une fois**
1. Créez un nouveau dataflow réservé aux instantanés.
2. Chargez le jeu quotidien avec un nœud edgemart et enregistrez-le sous un nouveau nom, comme « Pipeline Trended ». Lancez-le. Cela crée le jeu d'historique.

**Puis le modifier**
3. Ajoutez un second nœud edgemart qui charge le jeu d'historique.
4. Ajoutez les lignes du jour à l'historique avec append.
5. Pointez le nœud register sur l'append, pour que le résultat remplace l'historique.
6. Mettez à jour et planifiez-le. Ne le lancez pas maintenant, sinon aujourd'hui est enregistré deux fois.

L'historique grossit d'une copie entière à chaque fois.

Ajoutez une date d'instantané aux lignes quotidiennes. Sans elle, on ne distingue pas les copies.

Il existe aussi une application modèle d'instantané sous Create App, qui construit cela pour vous. Essayez-la d'abord.
