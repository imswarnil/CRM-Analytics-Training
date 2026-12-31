---
title: "Utilisateur d'intégration Analytics : son rôle"
description: "CRM Analytics lit Salesforce avec l'utilisateur d'intégration. Donnez-lui accès en lecture aux objets et champs personnalisés, et ne le supprimez jamais."
lang: fr
section: crm-analytics-setup
number: 3
slug: integration-user
nav: "Utilisateur d'intégration"
icon: plug
permalink: /fr/crm-analytics-setup/integration-user/
video: "0UrasqsdHXU"
start: 124
end: 233
moments:
  - at: 124
    label: "Qui lit vos données Salesforce"
  - at: 160
    label: "Donner accès aux champs personnalisés"
  - at: 190
    label: "Sa langue détermine les valeurs de vos données"
questions:
  - q: "La synchronisation échoue car elle ne peut pas lire un champ. Quelle est la cause probable ?"
    a: "L'utilisateur d'intégration n'a pas l'accès en lecture à ce champ. Donnez-lui l'accès au niveau du champ, puis relancez la synchronisation."
  - q: "L'utilisateur d'intégration peut lire beaucoup d'enregistrements. Comment protéger les données ?"
    a: "Son accès détermine seulement ce qui est importé. Utilisez le partage des applications et la sécurité au niveau des lignes du jeu de données pour limiter ce que chacun voit."
links:
  - title: "Trailhead : sécurité des données dans CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
Quand CRM Analytics copie des données de Salesforce, il lui faut un utilisateur pour les lire. C'est l'utilisateur d'intégration Analytics (Analytics Integration User). Salesforce le crée pour vous. Ne le supprimez pas, sinon les chargements de données s'arrêteront.

Par défaut, il peut lire la plupart des objets et champs standard. Il ne voit pas automatiquement vos éléments personnalisés. Quand vous ajoutez un objet ou un champ personnalisé :

1. Donnez à l'utilisateur d'intégration l'accès en lecture à l'objet.
2. Donnez-lui l'accès en lecture à chaque champ, avec la sécurité au niveau du champ.
3. Relancez la synchronisation et vérifiez les avertissements.

C'est la première chose à vérifier quand une synchronisation bute sur un champ que vous voyez très bien vous-même. Votre propre accès ne compte pas ici.

Cet utilisateur a un second effet, plus surprenant. Sa langue décide de la langue des **valeurs** chargées, comme les étapes des opportunités. Si les étapes arrivent en anglais alors qu'elles devraient être en français, regardez la langue et les paramètres régionaux de cet utilisateur. Les titres et en-têtes des tableaux de bord n'en dépendent pas.
