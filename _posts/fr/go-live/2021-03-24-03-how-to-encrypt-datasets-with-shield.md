---
title: Chiffrer les jeux de données avec Shield
nav: Chiffrer avec Shield
description: Les jeux de données peuvent être chiffrés au repos avec Salesforce Shield. Ils ont leur propre clé, et les anciennes clés restent pour lire les anciens jeux.
lang: fr
section: go-live
number: 3
slug: how-to-encrypt-datasets-with-shield
icon: lock
permalink: "/fr/go-live/how-to-encrypt-datasets-with-shield/"
video: "-_XMAbPTbW4"
start: 209.7
end: 260.8
moments:
- at: 209
  label: Il faut Shield
- at: 231
  label: Une clé séparée pour les jeux
- at: 245
  label: Quand la clé change
questions:
- q: Le chiffrement Shield contrôle-t-il les lignes qu'un utilisateur voit ?
  a: Non. Il protège les données stockées contre qui accède aux fichiers. Ce que voient les utilisateurs dépend toujours des autorisations, du partage des applications et du prédicat de sécurité.
- q: Qu'arrive-t-il aux anciens jeux de données quand vous créez une nouvelle clé ?
  a: 'L''ancienne clé est archivée, pas supprimée : les jeux chiffrés avec elle restent lisibles. Les nouvelles données sont chiffrées avec la nouvelle clé.'
links:
- title: 'Trailhead : débuter avec Shield Platform Encryption'
  url: https://trailhead.salesforce.com/content/learn/modules/spe_admins/spe_admins_get_started
---
Certaines entreprises, comme les banques et les hôpitaux, doivent chiffrer les données stockées avec une clé qu'elles contrôlent. CRM Analytics le permet pour les jeux de données grâce à **Shield Platform Encryption**, un produit Salesforce payant.

Avec Shield, vous créez dans Setup une clé pour Analytics. Elle est distincte de la clé des champs Salesforce habituels : activer l'une n'active pas l'autre.

Vous pouvez changer la clé plus tard. Supposons que dix jeux de données aient été écrits avec l'ancienne clé. Elle reste archivée, donc les dix s'ouvrent toujours. Les données écrites après le changement utilisent la nouvelle. Ne détruisez jamais une ancienne clé tant qu'un jeu de données en a besoin, car sans elle ces données ne peuvent plus être lues.

Ne confondez pas chiffrement et accès. Le chiffrement protège les fichiers stockés. Un utilisateur autorisé à ouvrir un jeu de données voit des valeurs normales et lisibles. Pour cacher des lignes, il faut toujours le partage ou un prédicat de sécurité.
