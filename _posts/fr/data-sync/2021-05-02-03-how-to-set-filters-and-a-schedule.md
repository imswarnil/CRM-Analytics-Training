---
title: 'Configurer la synchronisation : champs, filtres et calendrier'
nav: Champs, filtres, horaires
description: Ouvrez Connect dans Data Manager pour voir les objets synchronisés, filtrer les gros à la source et donner à chaque connexion son calendrier.
lang: fr
section: data-sync
number: 3
slug: how-to-set-filters-and-a-schedule
icon: calendar-clock
permalink: "/fr/data-sync/how-to-set-filters-and-a-schedule/"
video: Dll-NX8n5ys
start: 196.1
end: 388.8
moments:
- at: 196
  label: Trouver Connect dans Data Manager
- at: 246
  label: Quels champs sont synchronisés
- at: 273
  label: Filtrer les lignes à la source
- at: 320
  label: Lancer ou changer de mode
- at: 339
  label: Planifier chaque connexion
questions:
- q: Un objet a 50 millions de lignes et le tableau de bord veut deux ans. Où filtrer ?
  a: 'Dans les réglages de synchro de l''objet, pour ne copier que ces lignes. Chaque jeu issu de la copie reçoit le filtre : vérifiez que personne n''a besoin de données plus anciennes.'
- q: Un nouveau champ Salesforce n'apparaît pas dans votre recette. Que vérifier ?
  a: Que le champ est sélectionné dans l'objet synchronisé et que la synchro a tourné ensuite. Puis que l'Integration User y a accès en lecture.
---
Tout ce qui concerne la synchro se trouve sous **Connect** dans Data Manager. La première connexion est votre propre org Salesforce. Les connecteurs vers d'autres sources, comme Redshift ou une autre org, s'ajoutent aussi ici.

**Champs.** Cliquez sur un objet pour voir les champs copiés. CRM Analytics ne copie que ceux que quelqu'un a demandés, pas tout l'objet.

**Filtre.** Vous pouvez ajouter un filtre à un objet. Avec 50 millions d'opportunités et un besoin limité à cette année et l'an dernier, le filtre peut ramener cela à 10 millions. Chaque traitement suivant est plus rapide.

**Mode.** Pour chaque objet, choisissez complet ou incrémentiel.

**Calendrier.** Chaque connexion a son calendrier : les données Salesforce peuvent se synchroniser chaque heure et l'entrepôt une fois par nuit.

Attention au filtre. Il s'applique à tous les jeux qui utilisent cet objet. Si un collègue a ensuite besoin de cinq ans d'historique, son jeu en montrera deux sans avertissement. Notez les filtres posés et pourquoi.
