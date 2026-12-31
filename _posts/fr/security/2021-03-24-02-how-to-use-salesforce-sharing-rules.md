---
title: Utiliser les règles de partage Salesforce sur un jeu de données
nav: Héritage du partage
description: L'héritage du partage applique le partage d'un objet Salesforce à un jeu de données. Voyez où l'activer, ses limites et pourquoi il faut un secours.
lang: fr
section: security
number: 2
slug: how-to-use-salesforce-sharing-rules
icon: share-2
permalink: "/fr/security/how-to-use-salesforce-sharing-rules/"
video: bMAmFPI1qLY
start: 134.7
end: 280.3
moments:
- at: 134
  label: L'activer dans Setup
- at: 179
  label: Le définir sur le jeu de données
- at: 209
  label: Connaître les limites
- at: 236
  label: L'essayer avant un prédicat
- at: 249
  label: Utiliser les deux ensemble
questions:
- q: Pourquoi un jeu avec héritage du partage a-t-il encore besoin d'un prédicat de sécurité ?
  a: Le partage ne peut pas s'appliquer aux utilisateurs ayant accès à énormément d'enregistrements. Pour eux, le prédicat décide, et la valeur par défaut "false" ne montre aucune ligne.
- q: Que doit contenir un jeu pour que l'héritage du partage fonctionne ?
  a: L'Id de l'objet dont il suit le partage, par exemple l'Id d'opportunité si Opportunity est la source de partage.
links:
- title: 'Salesforce : guide de sécurité Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Votre admin Salesforce a déjà décidé qui peut voir quelle opportunité. L'héritage du partage fait suivre ces règles par un jeu de données : inutile de les réécrire.

Vous l'activez à deux endroits :

1. Dans Setup, ouvrez **Analytics**, puis **Settings**, et sélectionnez **Inherit sharing from Salesforce**. Dans les nouvelles orgs, c'est déjà activé.
2. Modifiez le jeu de données et choisissez la **source de partage** (sharing source), par exemple Opportunity. L'Id de cet objet doit être dans le jeu.

Si vous utilisez la synchronisation des données, activez aussi le partage de l'objet sous **Connect**.

Il ne convient pas à tous les cas. Seuls certains objets sont pris en charge, et les utilisateurs qui voient énormément d'enregistrements ne sont pas couverts. La vidéo dit environ 3 000 lignes : vérifiez la limite actuelle. Les traitements sont aussi un peu plus longs.

Pour les utilisateurs non couverts, le prédicat de sécurité prend le relais. Sa valeur par défaut avec le partage est `false`, c'est-à-dire aucune ligne. Les managers peuvent donc voir un tableau de bord vide alors que leur équipe voit les données. Écrivez un vrai prédicat pour eux.
