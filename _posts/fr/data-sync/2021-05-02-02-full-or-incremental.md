---
title: 'Synchronisation complète ou incrémentielle : laquelle ?'
nav: Complète ou incrémentielle
description: La synchro incrémentielle ne lit que les changements et est rapide, mais peut manquer suppressions et formules. Lancez une synchro complète de temps en temps.
lang: fr
section: data-sync
number: 2
slug: full-or-incremental
icon: history
permalink: "/fr/data-sync/full-or-incremental/"
video: Dll-NX8n5ys
start: 122.3
end: 195.6
moments:
- at: 122
  label: Plus de dataflows et connecteurs
- at: 136
  label: La limite de 100 objets
- at: 157
  label: Pourquoi la synchro complète reste utile
questions:
- q: Des opportunités supprimées restent affichées alors que la synchro tourne chaque heure. Pourquoi ?
  a: L'objet utilise sans doute la synchro incrémentielle, qui cherche les enregistrements modifiés et peut manquer les suppressions. Lancez une synchro complète, puis la recette ou le dataflow.
- q: Pourquoi un champ formule peut-il être périmé après une synchro incrémentielle ?
  a: Quand une formule change à cause d'un autre enregistrement, la date de dernière modification de celui-ci ne bouge pas. La synchro incrémentielle n'y voit rien et l'ignore.
---
La synchro a deux modes principaux pour chaque objet.

**Complète** (full) relit tous les enregistrements. Elle est plus lente et toujours juste.

**Incrémentielle** ne lit que les enregistrements modifiés depuis la dernière exécution. Elle est rapide et convient aux gros objets Salesforce synchronisés plusieurs fois par jour.

La faiblesse de la synchro incrémentielle est ce qu'elle ne voit pas. Elle regarde la date de modification d'un enregistrement. Un enregistrement supprimé peut rester dans votre copie, et une valeur changée sans toucher cette date, comme une formule, est ignorée. Le tableau de bord affiche alors des chiffres qui ne correspondent plus à Salesforce, et aucun traitement ne signale d'erreur.

Le remède est simple : lancez une synchro complète de temps en temps, par exemple chaque week-end. Il existe aussi, pour les objets Salesforce, une option complète périodique qui combine les deux.

Deux points de plus pour la planification. Vous pouvez synchroniser jusqu'à 100 objets, Salesforce et autres sources confondus. Et la synchro a son propre calendrier, séparé de vos recettes et dataflows.
