---
title: "Utilisateur de sécurité Analytics : son rôle"
description: "Il sert aux aperçus de recettes et lit les champs utilisateur des prédicats de sécurité, qui fixent les lignes visibles par chacun. Ne le supprimez jamais."
lang: fr
section: crm-analytics-setup
number: 4
slug: security-user
icon: lock
permalink: /fr/crm-analytics-setup/security-user/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "Aperçus de recettes"
  - at: 265
    label: "Prédicats de sécurité au niveau des lignes"
  - at: 294
    label: "Accès aux champs utilisateur personnalisés"
questions:
  - q: "Qu'est-ce qu'un prédicat de sécurité ?"
    a: "Un filtre sur un jeu de données qui décide des lignes que chaque utilisateur voit. Par exemple, 'OwnerId' == \"$User.Id\" ne montre à chacun que les enregistrements qui lui appartiennent."
  - q: "Quelle différence entre l'utilisateur d'intégration et l'utilisateur de sécurité ?"
    a: "L'utilisateur d'intégration lit les données Salesforce pour les importer dans CRM Analytics. L'utilisateur de sécurité lit les champs de l'objet User pour les prédicats de sécurité."
---
