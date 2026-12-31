---
title: "Vérifier l'accès CRM Analytics d'un utilisateur"
description: "Ouvrez un utilisateur dans Configuration et vérifiez ses licences d'ensemble d'autorisations et ses ensembles d'autorisations. Il lui faut les deux."
lang: fr
section: crm-analytics-setup
number: 7
slug: check-user-access
nav: "Vérifier les accès"
icon: user-check
permalink: /fr/crm-analytics-setup/check-user-access/
video: "0UrasqsdHXU"
start: 442
end: 518
moments:
  - at: 442
    label: "Ouvrir l'utilisateur dans Configuration"
  - at: 457
    label: "Vérifier la licence"
  - at: 487
    label: "Vérifier l'ensemble d'autorisations"
questions:
  - q: "Un utilisateur a la licence mais ne voit pas un tableau de bord. Que vérifier ?"
    a: "D'abord l'ensemble d'autorisations, puis si l'application est partagée avec lui, puis le prédicat de sécurité du jeu de données, qui peut masquer toutes les lignes."
  - q: "Comment donner l'accès à 200 utilisateurs d'un coup ?"
    a: "Ouvrez l'ensemble d'autorisations, choisissez Manage Assignments et sélectionnez plusieurs utilisateurs à la fois. Pour de plus longues listes, chargez les attributions avec Data Loader."
snippets:
  - title: "SOQL : quelles licences a cet utilisateur ?"
    lang: text
    code: |
      SELECT PermissionSetLicense.MasterLabel
      FROM PermissionSetLicenseAssign
      WHERE Assignee.Username = 'ana@example.com'
  - title: "SOQL : quels ensembles d'autorisations a cet utilisateur ?"
    lang: text
    code: |
      SELECT PermissionSet.Label
      FROM PermissionSetAssignment
      WHERE Assignee.Username = 'ana@example.com'
        AND PermissionSet.IsOwnedByProfile = false
---
Quand quelqu'un dit qu'Analytics ne marche pas pour lui, commencez par sa fiche utilisateur.

1. Dans Configuration, ouvrez Users et cliquez sur le nom de la personne.
2. Trouvez **Permission Set License Assignments**, les licences attribuées. CRM Analytics Plus devrait y être. L'utilisateur de la vidéo a aussi une licence Sales Analytics, qui couvre une application prête à l'emploi et non le produit complet.
3. Trouvez **Permission Set Assignments**, les ensembles d'autorisations attribués. Au moins un ensemble avec des autorisations Analytics devrait y figurer.
4. Cliquez sur un ensemble d'autorisations, ouvrez System Permissions et descendez pour voir quelles autorisations Analytics sont cochées. L'ensemble administrateur par défaut les a presque toutes.

Le cas le plus fréquent est une licence sans ensemble d'autorisations. La licence seule ne suffit pas.

Cherchez aussi le problème inverse. L'ensemble administrateur par défaut est facile à attribuer et donne un contrôle très large. Si un lecteur l'a, remplacez-le par un ensemble plus petit. Pour de nombreux utilisateurs, les requêtes de l'onglet Extraits de code vont plus vite que les clics.
