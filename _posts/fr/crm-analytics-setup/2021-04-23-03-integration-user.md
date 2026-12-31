---
title: "Utilisateur d'intégration Analytics : son rôle"
description: "CRM Analytics lit Salesforce avec l'utilisateur d'intégration. Donnez-lui accès en lecture aux objets et champs personnalisés, et ne le supprimez jamais."
lang: fr
section: crm-analytics-setup
number: 3
slug: integration-user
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
---
