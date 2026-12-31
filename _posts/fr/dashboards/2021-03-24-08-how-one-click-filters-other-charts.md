---
title: 'Faceting : comment un clic filtre les autres graphiques'
nav: Cliquer pour filtrer
description: Sélectionnez une barre et la carte saute à son État. Voyez comment le faceting relie les widgets, permet plusieurs sélections et le cas des vides.
lang: fr
section: dashboards
number: 8
slug: how-one-click-filters-other-charts
icon: mouse-pointer-2
permalink: "/fr/dashboards/how-one-click-filters-other-charts/"
video: pBkGxhKw5p4
start: 1320.3
end: 1404.7
moments:
- at: 1320
  label: Essayer les deux en aperçu
- at: 1332
  label: Un clic zoome la carte
- at: 1344
  label: Une seule sélection à la fois
- at: 1379
  label: Des affaires sans État, pourquoi
questions:
- q: Un graphique doit envoyer sa sélection aux autres sans réagir aux leurs. Possible ?
  a: 'Oui. Le faceting a des réglages séparés pour envoyer des sélections et pour appliquer les filtres d''autres widgets : coupez l''un et gardez l''autre.'
- q: Vous cliquez sur une opportunité et la carte se vide. Le tableau de bord est-il cassé ?
  a: Sans doute pas. Le compte n'a peut-être pas d'État de facturation, ou l'opportunité pas de compte. Regardez la ligne dans un tableau avant de modifier.
links:
- title: 'Trailhead : rendre les widgets interactifs'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Ouvrez l'aperçu et cliquez sur une opportunité. La carte zoome sur l'État de son compte. Vous n'avez rien configuré. Les widgets dont les requêtes portent sur le même jeu se filtrent par défaut : c'est le faceting.

Vous le contrôlez dans les réglages de chaque requête :

- **Faceting** décide quelles autres requêtes elle écoute : toutes, certaines ou aucune.
- **Broadcasting** décide si ses propres sélections sont envoyées aux autres.
- **Le type de sélection** décide si l'on peut choisir une valeur ou plusieurs. Le graphique à barres de la vidéo en permet une.

Certains clics donnent une carte vide. C'est un problème de données. L'opportunité n'a pas de compte, ou le compte pas d'État de facturation.

Décidez quoi faire de ces trous dans la recette, par exemple en remplaçant le vide par « Unknown ». Sinon un utilisateur le découvrira en réunion et cessera de faire confiance à la page.

Le faceting fonctionne dans un même jeu. Des graphiques sur des jeux différents ont besoin d'une connexion entre eux.
