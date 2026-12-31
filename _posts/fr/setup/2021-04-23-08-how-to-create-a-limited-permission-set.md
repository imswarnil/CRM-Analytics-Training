---
title: "Créer un ensemble d'autorisations limité"
description: "Créez un ensemble d'autorisations pour utiliser, créer et télécharger des tableaux de bord sans toucher aux dataflows ni aux connexions, puis attribuez-le."
lang: fr
section: setup
number: 8
slug: how-to-create-a-limited-permission-set
nav: "Créer un accès limité"
icon: user-plus
permalink: /fr/setup/how-to-create-a-limited-permission-set/
video: "0UrasqsdHXU"
start: 518
end: 639
moments:
  - at: 518
    label: "Créer un ensemble d'autorisations"
  - at: 551
    label: "Choisir les autorisations système"
  - at: 596
    label: "L'attribuer aux utilisateurs"
questions:
  - q: "De quelles autorisations a besoin un créateur de tableaux de bord ?"
    a: "Use Analytics, créer et modifier des tableaux de bord, et créer des applications. Ajoutez la modification des recettes et dataflows seulement s'il prépare aussi les données."
  - q: "Pourquoi créer votre propre ensemble d'autorisations plutôt que d'utiliser le standard ?"
    a: "Les ensembles standard peuvent donner trop ou trop peu. Le vôtre donne seulement ce dont un rôle a besoin et reste facile à contrôler."
---
Salesforce fournit un ensemble administrateur et un ensemble utilisateur par défaut. L'un est souvent trop large et l'autre trop restreint : vous créez donc le vôtre, entre les deux.

1. Dans Configuration, cherchez Permission Sets et choisissez New.
2. Donnez-lui un nom qui dit ce qu'il permet, comme « Accès limité à CRM Analytics ».
3. Ouvrez **System Permissions** et choisissez Edit.
4. Cochez ce dont le rôle a besoin. Dans l'exemple : utiliser Analytics, créer des applications, créer des tableaux de bord et télécharger.
5. Laissez de côté ce dont il n'a pas besoin, ici modifier les dataflows et ajouter des connexions.
6. Enregistrez, puis attribuez l'ensemble à vos utilisateurs.

Ces utilisateurs ont toujours besoin de la licence d'ensemble d'autorisations. S'ils existent déjà dans Salesforce, la licence et cet ensemble sont tout ce que vous ajoutez dans Configuration.

Testez l'ensemble avant de le distribuer. Connectez-vous en tant qu'utilisateur de test et essayez les deux listes : ce qui doit marcher et ce qui doit être bloqué. Un administrateur qui teste avec son propre compte voit que tout marche et n'apprend rien.
