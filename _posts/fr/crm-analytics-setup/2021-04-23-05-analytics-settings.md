---
title: "Paramètres Analytics dans Salesforce"
description: "Trouvez les paramètres Analytics dans la Configuration de Salesforce, activez ou désactivez des fonctions et testez les bêtas en sandbox avant la production."
lang: fr
section: crm-analytics-setup
number: 5
slug: analytics-settings
nav: "Paramètres Analytics"
icon: settings
permalink: /fr/crm-analytics-setup/analytics-settings/
video: "0UrasqsdHXU"
start: 312
end: 366
moments:
  - at: 312
    label: "Ouvrir les paramètres Analytics"
  - at: 326
    label: "Activer ou désactiver des fonctions"
  - at: 342
    label: "Essayer les fonctions bêta en sandbox"
questions:
  - q: "Comment activer CRM Analytics dans une org ?"
    a: "Dans Configuration, cherchez Analytics, ouvrez Getting Started et activez CRM Analytics. Attribuez ensuite les licences et les ensembles d'autorisations aux utilisateurs."
  - q: "Pourquoi tester d'abord les paramètres Analytics en sandbox ?"
    a: "Certains paramètres activent des fonctions bêta ou changent le chargement des données. Une sandbox montre l'effet avant que de vrais utilisateurs et tableaux de bord en dépendent."
---
La dernière partie de la première configuration est la page des paramètres. Dans la Configuration de Salesforce, cherchez Analytics et ouvrez Settings. Vous obtenez une liste de fonctions avec des cases à cocher.

Ces choix ne valent que pour une org. Ce que vous activez dans une sandbox ne s'active pas tout seul en production : notez chaque changement et refaites-le là-bas volontairement.

Parcourez la liste une fois au début d'un projet :

1. Lisez ce que fait chaque option.
2. Laissez désactivé ce dont le projet n'a pas besoin. Les connexions de sortie, par exemple, envoient des données hors du système : quelqu'un doit décider qu'on les veut.
3. Essayez d'abord les fonctions bêta dans une sandbox. Au printemps 2021, l'écriture de requêtes en SQL en faisait partie.

Les fonctions et leurs mentions bêta ont changé depuis l'enregistrement : lisez votre propre page, pas celle de la vidéo. S'il manque dans votre org un menu ou un connecteur vu dans un tutoriel, cette page est un bon endroit où regarder.
