---
title: Construire en production et garder des sauvegardes
nav: Construire en production
description: Vous pouvez créer des tableaux de bord CRM Analytics en production avec une application et un traitement séparés. Gardez aussi des copies de vos fichiers JSON.
lang: fr
section: go-live
number: 2
slug: how-to-build-in-production-safely
icon: archive
permalink: "/fr/go-live/how-to-build-in-production-safely/"
video: "-_XMAbPTbW4"
start: 124.1
end: 209.6
moments:
- at: 124
  label: Est-ce sûr de construire en production ?
- at: 141
  label: Utiliser une application séparée
- at: 170
  label: Sauvegarder les fichiers JSON
- at: 199
  label: Garder les versions
questions:
- q: Peut-on développer des tableaux de bord CRM Analytics directement en production ?
  a: 'Oui, si les règles de l''entreprise le permettent. Les tableaux de bord ne font que lire : une application privée et des recettes séparées gardent votre travail loin des utilisateurs jusqu''à ce qu''il soit prêt.'
- q: Comment récupérer une ancienne version d'un tableau de bord ?
  a: CRM Analytics garde les versions précédentes des tableaux de bord, lentilles, recettes et dataflows, jusqu'à 20 chacun. Restaurez-en une via l'historique des versions, la REST API ou Salesforce CLI.
links:
- title: 'Salesforce Developers : sauvegarder et restaurer avec la History API'
  url: https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-asset-history.html
---
Pour le code Apex, la réponse est toujours « développer en sandbox ». L'analytique est différente, car un tableau de bord lit les données sans les modifier. Beaucoup d'équipes construisent en production, où les données sont réelles et complètes.

C'est sûr à deux conditions :

- Travaillez dans une **application séparée** que seuls les créateurs peuvent ouvrir.
- Utilisez une **recette ou un dataflow séparé**, pour qu'une erreur ne casse pas un jeu de données utilisé.

Quand le tableau de bord est prêt, déplacez-le dans l'application partagée. Si votre entreprise a des règles de livraison strictes, utilisez une sandbox et déployez.

**Sauvegardes.** Au moment de l'enregistrement, le conseil était de télécharger les fichiers de dataflow et d'enregistrer les tableaux de bord sous de nouveaux noms. Aujourd'hui, CRM Analytics garde jusqu'à 20 versions antérieures de chaque tableau de bord, lentille, recette et dataflow. Cet historique est supprimé avec l'élément, et il n'inclut pas le XMD d'un jeu de données.

L'ancienne habitude reste donc utile. Téléchargez le JSON avant un gros changement et gardez-le en dehors de l'org.
