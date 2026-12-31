---
title: "Utilisateur de sécurité Analytics : son rôle"
description: "Il sert aux aperçus de recettes et lit les champs utilisateur des prédicats de sécurité, qui fixent les lignes visibles par chacun. Ne le supprimez jamais."
lang: fr
section: setup
number: 4
slug: what-the-security-user-does
nav: "Utilisateur de sécurité"
icon: lock
permalink: /fr/setup/what-the-security-user-does/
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
snippets:
  - title: "Prédicat de sécurité : afficher seulement mes enregistrements"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "Prédicat de sécurité : mes enregistrements ou ceux de ma région"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Region' == "$User.Region__c"
links:
  - title: "Trailhead : sécurité des données dans CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
L'utilisateur de sécurité Analytics (Analytics Security User) est le second utilisateur spécial créé par Salesforce. La vidéo lui donne deux rôles.

Le premier est l'aperçu des recettes. Pendant que vous construisez une recette, vous voyez des lignes d'exemple à chaque étape, et Ziad explique que c'est cet utilisateur qui les lit.

Le second compte davantage : la sécurité au niveau des lignes. Un **prédicat de sécurité** est un filtre sur un jeu de données. Il compare une colonne des données avec un champ de la personne qui regarde. C'est ainsi que deux personnes ouvrent le même tableau de bord et que l'une voit 1 000 lignes quand l'autre en voit 2 000.

Pour faire la comparaison, CRM Analytics lit l'objet User par l'intermédiaire de l'utilisateur de sécurité. Les champs utilisateur standard fonctionnent tout de suite. Si votre prédicat utilise un champ personnalisé, comme une région sur l'utilisateur, donnez d'abord à l'utilisateur de sécurité l'accès en lecture à ce champ.

Ne supprimez jamais cet utilisateur. L'onglet Extraits de code contient deux prédicats pour démarrer. À gauche, une colonne du jeu de données ; à droite, un champ de l'utilisateur.
