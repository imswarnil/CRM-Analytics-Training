---
title: Recevoir un tableau en CSV par e-mail
description: Abonnez-vous à un tableau et ses lignes arrivent en fichier CSV joint à l'e-mail planifié. Cela demande une autorisation de plus et a des limites.
lang: fr
section: share-dashboards
number: 7
slug: how-to-get-a-table-as-csv-by-email
nav: Tableaux par e-mail
icon: file-spreadsheet
permalink: "/fr/share-dashboards/how-to-get-a-table-as-csv-by-email/"
video: O3VOuWrCsIY
start: 1000.4
end: 1143.8
moments:
- at: 1000
  label: Les tableaux fonctionnent autrement
- at: 1037
  label: L'autorisation supplémentaire
- at: 1076
  label: Un fichier CSV dans l'e-mail
- at: 1100
  label: Taille de fichier et limites
questions:
- q: Un utilisateur peut s'abonner aux graphiques mais pas aux tableaux. Que manque-t-il ?
  a: 'Les tableaux font sortir de vraies données de l''org : l''autorisation d''abonnement ne suffit pas. Ajoutez Download CRM Analytics Data par un ensemble d''autorisations.'
- q: Quel risque signaler avant d'autoriser les abonnements à des tableaux ?
  a: 'Le CSV quitte Salesforce et peut être transféré à n''importe qui : le partage d''application ne le protège plus. Réservez l''autorisation à ceux qui en ont besoin et excluez les champs sensibles.'
---
Vous pouvez vous abonner à un tableau comme à un graphique, mais le résultat diffère. Un graphique arrive en image. Un tableau arrive en **fichier CSV** joint à l'e-mail, avec les données dedans.

Comme des lignes quittent l'org, l'autorisation d'abonnement habituelle ne suffit pas. Si l'option d'abonnement manque sur un tableau :

1. Dans Setup, créez un petit ensemble d'autorisations juste pour cela.
2. Activez l'autorisation supplémentaire.
3. Affectez-le aux utilisateurs qui ont besoin du fichier.
4. Demandez-leur d'actualiser et de rouvrir le menu du tableau.

La vidéo montre une autorisation nommée pour les abonnements aux tableaux. Trailhead indique désormais **Download CRM Analytics Data** comme celle qu'il faut.

Il y a des limites. La vidéo donne environ 3 Mo par fichier, plus une limite de tableaux par abonnement. Vérifiez les chiffres actuels dans Salesforce Help avant de le promettre à une équipe.

Si quelqu'un veut un export complet chaque nuit, utilisez une connexion de sortie ou une autre intégration.
