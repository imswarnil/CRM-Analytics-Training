---
title: Les quatre niveaux de sécurité d'un jeu de données
nav: Quatre niveaux d'accès
description: Connexion, licence et autorisations, partage d'application, puis lignes. Vérifiez ces niveaux dans l'ordre quand un utilisateur voit trop ou rien.
lang: fr
section: security
number: 1
slug: the-four-layers-explained
icon: layers-2
permalink: "/fr/security/the-four-layers-explained/"
video: bMAmFPI1qLY
start: 3.4
end: 134.9
moments:
- at: 3
  label: 'Connexion : qui êtes-vous ?'
- at: 28
  label: Licence et autorisations
- at: 68
  label: Accès à une application
- at: 81
  label: Accès aux lignes
- at: 107
  label: Et les champs isolés ?
questions:
- q: Deux utilisateurs ouvrent le même tableau de bord et voient des totaux différents. Est-ce une panne ?
  a: 'En général non. La sécurité au niveau des lignes ne donne à chacun que les lignes qu''il peut voir : les totaux diffèrent.'
- q: Comment cacher un champ sensible à certains utilisateurs de CRM Analytics ?
  a: Les jeux de données n'ont pas de sécurité au niveau des champs. Retirez le champ du jeu partagé et créez un second jeu qui le contient, dans une application réservée aux bonnes personnes.
links:
- title: 'Trailhead : contrôler l''accès et sécuriser vos données'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
- title: 'Salesforce : guide de sécurité Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
L'accès dans CRM Analytics se décide en quatre niveaux, de l'extérieur vers l'intérieur.

1. **Connexion.** Vous êtes un utilisateur Salesforce et pouvez vous connecter.
2. **Licence et autorisations.** Une licence d'ensemble d'autorisations et un ensemble d'autorisations décident ce que vous pouvez faire : voir, explorer ou construire.
3. **Application.** Tableaux de bord, lentilles et jeux vivent dans des applications. Si une application n'est pas partagée avec vous, vous ne savez même pas qu'elle existe.
4. **Lignes.** Deux personnes ouvrent le même tableau de bord. L'une voit 10 000 lignes, l'autre 5 000. La sécurité du jeu de données en décide.

Quand quelqu'un signale un problème, parcourez les niveaux dans cet ordre. « Je ne trouve pas le tableau de bord » relève du niveau trois. « Le tableau de bord est vide » relève en général du niveau quatre.

La sécurité au niveau des champs de Salesforce ne suit pas dans un jeu de données. Si l'Integration User peut lire un champ de salaire et que vous l'ajoutez à un jeu, toute personne ayant accès à ce jeu peut le voir. Écartez ces champs, ou gardez-les dans un jeu séparé.
