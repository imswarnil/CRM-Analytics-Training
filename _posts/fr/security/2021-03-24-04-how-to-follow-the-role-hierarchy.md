---
title: Prédicat de sécurité avec la hiérarchie des rôles
nav: Hiérarchie des rôles
description: Les managers voient les enregistrements de tous ceux sous eux. L'étape flatten liste les rôles au-dessus de chaque propriétaire, et le prédicat cherche le vôtre.
lang: fr
section: security
number: 4
slug: how-to-follow-the-role-hierarchy
icon: network
permalink: "/fr/security/how-to-follow-the-role-hierarchy/"
video: bMAmFPI1qLY
start: 398.6
end: 481.8
moments:
- at: 398
  label: Votre rôle est dans le chemin
- at: 424
  label: Ce que voit un commercial
- at: 436
  label: Ce que voit un manager
- at: 462
  label: Ce que voit le rôle le plus haut
questions:
- q: Comment un manager peut-il voir les opportunités de toute son équipe dans un jeu ?
  a: Aplatissez l'objet UserRole pour que chaque propriétaire ait la liste des rôles au-dessus, ajoutez-la au jeu et comparez-la à $User.UserRoleId dans le prédicat.
- q: Dans un dataflow, à quoi sert flatten ?
  a: Aux hiérarchies, comme les rôles. Il remonte les niveaux et stocke tous les parents, dans un champ multivaleur pour filtrer et dans un chemin lisible.
snippets:
- title: Ses lignes, ou celles des rôles sous soi
  lang: text
  code: '''Owner.Role.Roles'' == "$User.UserRoleId" || ''OwnerId'' == "$User.Id"

    '
- title: Aplatir la hiérarchie des rôles dans un dataflow
  lang: json
  code: |
    "Flatten_UserRole": {
      "action": "flatten",
      "parameters": {
        "source": "Extract_UserRole",
        "self_field": "Id",
        "parent_field": "ParentRoleId",
        "multi_field": "Roles",
        "path_field": "RolePath"
      }
    }
links:
- title: 'Salesforce : guide de sécurité Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Un manager doit voir ses enregistrements et ceux de tous ceux qui sont sous lui. Un test sur le seul propriétaire ne suffit pas, car la ligne connaît son propriétaire et non le manager de celui-ci.

Le jeu a donc besoin d'un champ de plus : la liste de tous les rôles au-dessus du propriétaire. L'étape **flatten** la crée à partir de la hiérarchie des rôles Salesforce, et le traitement l'ajoute à chaque ligne via le propriétaire.

Le prédicat a alors deux conditions reliées par « ou » :

- la ligne est à moi, ou
- mon rôle est dans la liste des rôles au-dessus du propriétaire.

Prenez une petite équipe où Zoe rend compte à Victor et Victor à Maria. Zoe ne voit que ses affaires. Victor voit les siennes et celles de Zoe. Maria ne possède rien et voit tout de même tout, car son rôle est au-dessus de chaque propriétaire.

Gardez la première condition. Sans elle, un commercial peut ne pas voir ses propres affaires.
