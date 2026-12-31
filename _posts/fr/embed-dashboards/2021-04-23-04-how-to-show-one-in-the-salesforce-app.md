---
title: Afficher un tableau de bord dans l'application mobile Salesforce
description: Passez la page d'enregistrement en vue téléphone, ajoutez de nouveau le composant et ses filtres. L'application utilise alors la mise en page mobile.
lang: fr
section: embed-dashboards
number: 4
slug: how-to-show-one-in-the-salesforce-app
nav: Sur la page mobile
icon: tablet-smartphone
permalink: "/fr/embed-dashboards/how-to-show-one-in-the-salesforce-app/"
video: keuwXKOcp1g
start: 435.9
end: 643.6
moments:
- at: 435
  label: Ordinateur et téléphone sont séparés
- at: 452
  label: Application Salesforce ou Analytics ?
- at: 502
  label: Ajouter le composant à la vue mobile
- at: 535
  label: La mise en page mobile est utilisée
- at: 570
  label: Mises en page iOS et Android
- at: 596
  label: Vérifier le résultat
questions:
- q: Le tableau de bord est sur la page de compte à l'ordinateur mais pas sur mobile. Pourquoi ?
  a: La vue téléphone de la page se configure à part. Passez Lightning App Builder en téléphone, ajoutez-y le composant et refaites les filtres.
- q: Quelle mise en page apparaît dans l'application mobile Salesforce ?
  a: 'Celle dont les propriétés d''appareil correspondent au téléphone. L''aperçu de Lightning App Builder peut en montrer une autre : vérifiez sur un vrai téléphone.'
---
Un tableau de bord ajouté à la page ordinateur n'apparaît pas de lui-même sur les téléphones. La vue téléphone se configure à part.

Sachez d'abord de quelle application vous parlez. L'**application CRM Analytics** sert à explorer tableaux de bord et données. L'**application Salesforce** est là où l'on travaille sur les enregistrements. Ici, le tableau de bord apparaît sur le compte dans l'application Salesforce, où l'on peut toucher et agrandir des graphiques mais faire moins que dans l'application Analytics.

1. Modifiez la page de compte et passez la vue d'ordinateur à téléphone.
2. Faites glisser le composant de tableau de bord sur la page téléphone.
3. Ajoutez de nouveau les filtres, un par jeu de données. Ils ne sont pas copiés depuis l'ordinateur.
4. Enregistrez et vérifiez sur un vrai téléphone.

Si le tableau de bord a une mise en page mobile, le téléphone l'utilise, même si l'éditeur de page montre celle de l'ordinateur. Vous pouvez avoir une mise en page pour iOS et une autre pour Android en réglant la plateforme de chacune.

Ouvrez ensuite un compte et confirmez que seules ses opportunités apparaissent.
