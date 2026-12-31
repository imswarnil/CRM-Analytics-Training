---
title: Données Snowflake en direct et connexions de sortie
nav: Données en direct, sortie
description: Interrogez une table Snowflake en direct depuis un tableau de bord sans la copier, et envoyez des données préparées vers S3 ou Snowflake.
lang: fr
section: data-sync
number: 4
slug: how-to-use-live-snowflake-data
icon: snowflake
permalink: "/fr/data-sync/how-to-use-live-snowflake-data/"
video: Dll-NX8n5ys
start: 388.6
end: 548.2
moments:
- at: 388
  label: Connexion via MuleSoft
- at: 402
  label: Copier la table ou l'interroger
- at: 441
  label: Créer un jeu de données en direct
- at: 465
  label: Envoyer vers S3 ou Snowflake
- at: 516
  label: Le retrouver dans les jeux en direct
questions:
- q: Quelle différence entre une table Snowflake synchronisée et une table en direct ?
  a: 'La synchronisée est copiée dans CRM Analytics selon un calendrier. La table en direct reste dans Snowflake, chaque requête s''y exécute : données à jour mais vitesse liée à Snowflake.'
- q: Comment envoyer des données de CRM Analytics vers un autre système ?
  a: Créez une connexion de sortie, par exemple vers S3 ou Snowflake, et écrivez-y depuis une recette avec un nœud de sortie.
---
Toutes les données n'ont pas à être copiées. Il y a trois façons de travailler avec des sources externes.

**Connexion d'entrée.** La table est copiée par la synchro selon un calendrier. Les recettes peuvent alors la joindre aux données Salesforce.

**Connexion en direct.** La table reste dans Snowflake. Vous la choisissez, choisissez une application où la ranger, et elle apparaît dans Analytics Studio comme jeu de données en direct. Vous l'explorez comme n'importe quel jeu, mais chaque clic envoie une requête à Snowflake et rapporte la réponse.

**Connexion de sortie.** Les données vont dans l'autre sens. Une recette écrit son résultat dans S3 ou Snowflake, où d'autres équipes peuvent l'utiliser.

Choisissez le direct quand la table est très grande ou doit être à jour. Choisissez la copie quand il faut la joindre à des enregistrements Salesforce ou quand la vitesse compte pour beaucoup d'utilisateurs. En direct, chaque clic de chaque lecteur fait travailler l'entrepôt, et quelqu'un paie pour cela.

Le nom actuel de l'option en direct chez Salesforce est direct data.
