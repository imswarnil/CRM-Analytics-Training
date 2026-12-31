---
title: Ajouter l'onglet Analytics et créer sa première application
nav: Onglet et application
description: Placez l'onglet Analytics dans une application Salesforce pour qu'on le trouve, puis créez une application vide pour votre travail et contrôlez ses accès.
lang: fr
section: explore-data
number: 1
slug: how-to-create-your-first-app
icon: panel-top
permalink: "/fr/explore-data/how-to-create-your-first-app/"
video: G3NLtd5A1VM
start: 15.9
end: 171.8
moments:
- at: 15
  label: L'onglet manque dans Sales
- at: 55
  label: L'ajouter à la barre de navigation
- at: 85
  label: Créer une application vide
- at: 131
  label: Partager l'application
questions:
- q: Des utilisateurs ne trouvent pas CRM Analytics dans Salesforce. Que vérifiez-vous ?
  a: D'abord leur licence et leur ensemble d'autorisations. Ajoutez ensuite l'onglet Analytics à l'application Lightning qu'ils utilisent, ou montrez-leur Analytics Studio dans l'App Launcher.
- q: Que se passe-t-il quand on partage une application avec un rôle ?
  a: Les personnes de ce rôle peuvent ouvrir les tableaux de bord, lentilles et jeux de données avec le niveau d'accès donné. La sécurité au niveau des lignes limite toujours ce qu'elles voient.
links:
- title: 'Trailhead : créer des applications CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
La plupart des utilisateurs ne chercheront pas l'analytique dans l'App Launcher. Mettez-la là où ils travaillent déjà :

1. Ouvrez l'application Salesforce qu'ils utilisent, par exemple Sales.
2. Sélectionnez le crayon à la fin de la barre de navigation.
3. Ajoutez **Analytics**, remontez-le dans la liste et enregistrez.

Cela modifie votre propre barre de navigation. Pour donner l'onglet à tout le monde, un admin l'ajoute à l'application dans App Manager.

Préparez ensuite une place pour votre travail. Dans Analytics Studio, choisissez **Create**, puis **App**, puis une application vide, et nommez-la. Elle est vide au départ. Plus tard, elle contiendra jeux de données, lentilles et tableaux de bord.

Une application est plus qu'un dossier. Son bouton **Share** décide qui entre : des utilisateurs, des groupes ou des rôles Salesforce. Une personne sans accès ne reçoit pas d'erreur. L'application n'est simplement pas dans sa liste : « je ne vois pas le tableau de bord » veut donc très souvent dire « l'application n'a pas été partagée avec moi ».

Organisez les applications autour des personnes qui les utilisent, pas autour des jeux de données.
