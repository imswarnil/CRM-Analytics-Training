---
title: Lancer la synchro des données avant le premier exercice Einstein
nav: Synchroniser une fois
description: Dans une org d'entraînement, lancez la synchro une fois dans Data Manager pour que l'objet Daily Sales ait des données dans CRM Analytics avant de créer un jeu.
lang: fr
section: stories
number: 1
slug: how-to-run-data-sync-once
icon: refresh-cw
permalink: "/fr/stories/how-to-run-data-sync-once/"
video: yys0c9zPyj4
start: 86.1
end: 181.0
moments:
- at: 86
  label: Une étape pour les orgs d'entraînement
- at: 104
  label: Se connecter et ouvrir Analytics Studio
- at: 123
  label: Ouvrir Data Manager
- at: 140
  label: Vérifier l'objet Daily Sales
- at: 154
  label: Lancer la synchro maintenant
questions:
- q: Que fait une synchronisation des données dans CRM Analytics ?
  a: Elle copie les données des objets Salesforce dans CRM Analytics. Les recettes et les dataflows peuvent ensuite utiliser la copie synchronisée.
- q: Un objet est dans la connexion mais n'a pas de données dans CRM Analytics. Que vérifiez-vous ?
  a: Vérifiez si la synchro a déjà tourné pour lui. Sinon, lancez la connexion et attendez la fin du traitement.
---
Cette étape compte dans une nouvelle org d'entraînement. L'objet personnalisé **Daily Sales** et ses enregistrements sont déjà là, mais CRM Analytics ne les a peut-être pas encore copiés.

1. Connectez-vous sur login.salesforce.com avec l'utilisateur de votre org d'entraînement.
2. Ouvrez Analytics Studio et allez dans **Data Manager**.
3. Regardez la connexion et trouvez l'objet Daily Sales. Vérifiez s'il a déjà tourné.
4. Sinon, lancez maintenant toute la connexion. Elle synchronise tous ses objets.

Vous n'avez à le faire qu'une fois pour cet exercice, et seulement si vous ne l'avez pas fait pour un précédent, comme les tableaux de bord ou les jeux de données. La synchro peut tourner en arrière-plan pendant que vous regardez les enregistrements dans Salesforce.

Si vous la sautez, l'objet peut sembler vide quand vous créez le jeu de données. Les écrans ont changé depuis 2021 : les noms dans Data Manager peuvent donc différer un peu.
