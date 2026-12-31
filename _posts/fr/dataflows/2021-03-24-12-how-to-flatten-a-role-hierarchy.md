---
title: 'Aplatir une hiérarchie de rôles : comment ça marche'
description: Le nœud flatten écrit tous les managers d'un rôle dans un champ. Voyez comment une table parent-enfant devient un chemin, utile à la sécurité des lignes.
lang: fr
section: dataflows
number: 12
slug: how-to-flatten-a-role-hierarchy
nav: Aplatir une hiérarchie
icon: network
permalink: "/fr/dataflows/how-to-flatten-a-role-hierarchy/"
video: RMf50gmKnng
start: 925.9
end: 1215.1
moments:
- at: 925
  label: Quand faut-il flatten
- at: 976
  label: Une petite hiérarchie sur papier
- at: 1017
  label: La même hiérarchie en table
- at: 1046
  label: Ce qu'ajoute flatten
- at: 1121
  label: Joindre le chemin à votre jeu
- at: 1169
  label: Comment les managers voient l'équipe
questions:
- q: Que fait la transformation flatten ?
  a: 'Elle lit une table de nœuds et de parents et donne à chaque nœud deux champs : la liste multivaleur de tous ceux au-dessus, et le même chemin en texte.'
- q: Comment les managers voient-ils les enregistrements de tous ceux sous eux ?
  a: Aplatissez la hiérarchie des rôles, joignez les rôles au propriétaire de chaque enregistrement et écrivez un prédicat qui vérifie que le rôle de l'utilisateur est dans la liste.
- q: Quelles hiérarchies autres que les rôles peut-on aplatir ?
  a: Toute hiérarchie à champ parent, comme les comptes parents, les familles de produits ou les territoires.
snippets:
- title: Aplatir les rôles des utilisateurs
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath",
          "include_self_id": false
        }
      }
    }
links:
- title: 'Salesforce Ben : aperçu des transformations de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Dans Salesforce, chaque rôle ne connaît que son parent direct. Une table dit que Z rend compte à V, et V à M, mais aucune ligne ne dit que Z est aussi sous M.

Flatten gravit cette échelle et écrit tout le chemin sur une ligne. Pour Z, le résultat est « V, M ». Pour un rôle au sommet, il n'y a personne au-dessus.

Il devient utile quand vous le joignez à vos données :

1. Lisez et aplatissez les rôles des utilisateurs.
2. Joignez le résultat aux utilisateurs par rôle.
3. Joignez les utilisateurs aux opportunités par propriétaire.

Chaque opportunité porte maintenant la liste des rôles au-dessus de son propriétaire. M peut ne posséder aucune affaire, mais son rôle figure sur chaque ligne de l'équipe : une règle de sécurité peut donc la lui montrer.

Un réglage sème la confusion. Par défaut, la liste ne contient que les rôles au-dessus, pas le rôle lui-même. Activez **Include self ID** si vous voulez les deux, ou ajoutez le propriétaire à votre règle de sécurité.
