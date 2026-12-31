---
title: 'Mise en forme conditionnelle : rouge, jaune et vert'
nav: Rouge, jaune, vert
description: 'Configurez une mise en forme conditionnelle sur une jauge : la mesure, trois tranches, les couleurs et les noms faible, moyen et élevé.'
lang: fr
section: dashboards
number: 10
slug: how-to-color-by-threshold
icon: traffic-cone
permalink: "/fr/dashboards/how-to-color-by-threshold/"
video: 947dd51bXE4
start: 1.1
end: 100.2
moments:
- at: 1
  label: Pourquoi colorer un nombre
- at: 15
  label: Choisir les deux limites
- at: 40
  label: 'Première tranche : sous 26 millions'
- at: 54
  label: Deuxième tranche en jaune
- at: 78
  label: Troisième tranche en vert
questions:
- q: Que faut-il savoir avant de fixer des limites de couleur ?
  a: Ce que le métier juge bon ou mauvais, et qui en décide. Sans limites convenues, les couleurs déclenchent des débats et n'aident personne à agir.
- q: Rouge, jaune et vert suffisent-ils pour montrer un statut ?
  a: Pas pour tous, car certains ne distinguent pas le rouge du vert. Donnez aussi à chaque tranche un libellé comme faible, moyen, élevé.
---
Une jauge dit 40 millions. Est-ce bien ? La mise en forme conditionnelle répond par une couleur.

1. Sélectionnez le widget et ouvrez **Conditional Formatting** dans ses propriétés.
2. Choisissez la mesure, ici la somme du montant, et travaillez avec des tranches (bins). Une tranche est une plage de valeurs avec sa couleur.
3. Réglez la première tranche sur tout ce qui est sous 26 millions, en rouge, libellée « Low ».
4. Ajoutez une deuxième tranche jusqu'à 65 millions, en jaune, libellée « Medium ».
5. La dernière prend tout ce qui dépasse. Mettez-la en vert et libellez-la « High ».
6. Enregistrez.

Les libellés valent la minute de plus. Ils aident ceux qui ne distinguent pas le rouge du vert et expliquent la couleur à un nouvel utilisateur.

Les limites de la vidéo servent à s'entraîner. Dans un vrai projet, demandez-les au responsable de l'indicateur.

Souvenez-vous aussi que les limites ne suivent pas un filtre. Si 65 millions est bien pour toute l'entreprise, une région restera rouge toute l'année.
