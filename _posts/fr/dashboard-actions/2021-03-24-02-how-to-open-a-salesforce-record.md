---
title: Ouvrir un enregistrement Salesforce depuis un tableau de bord
description: 'Définissez une action sur le nom d''opportunité : objet, champ contenant l''ID, et droit d''ouvrir l''enregistrement ou de lancer des actions rapides.'
lang: fr
section: dashboard-actions
number: 2
slug: how-to-open-a-salesforce-record
nav: Ouvrir un enregistrement
icon: external-link
permalink: "/fr/dashboard-actions/how-to-open-a-salesforce-record/"
video: vr5qqwdUbac
start: 169.5
end: 283.0
moments:
- at: 169
  label: Choisir le champ à cliquer
- at: 183
  label: Choisir l'objet à ouvrir
- at: 197
  label: Le jeu doit contenir l'ID
- at: 223
  label: Les champs affichés
- at: 247
  label: Ouvrir ou lancer des actions rapides
questions:
- q: Une action n'ouvre rien ou le mauvais enregistrement. Que vérifier d'abord ?
  a: Le champ d'ID d'enregistrement dans la configuration. Il doit contenir l'ID de l'objet choisi, par exemple Opportunity ID pour Opportunity.
- q: Un utilisateur peut-il modifier par une action un enregistrement auquel il n'a pas accès ?
  a: Non. L'action s'exécute avec son propre accès Salesforce. S'il ne peut ni l'ouvrir ni le modifier dans Salesforce, l'action n'y change rien.
snippets:
- title: Réglages pour le nom d'opportunité
  lang: text
  code: |
    Dataset field:              Opportunity Name
    Salesforce object:          Opportunity
    Record ID field:            Opportunity ID
    Display fields:             Opportunity Name
    Open Salesforce record:     on
    Perform Salesforce actions: all actions
---
Le but : dès que quelqu'un voit un nom d'opportunité, il peut aller sur cette opportunité.

Dans **Configure Actions**, choisissez le champ Name et remplissez le panneau :

1. **Salesforce object** : le type d'enregistrement à ouvrir, ici Opportunity.
2. **Record ID field** : le champ du jeu de données qui contient l'ID de cet enregistrement, ici Opportunity ID.
3. **Display fields** : ce qu'il faut montrer si l'utilisateur doit choisir entre plusieurs enregistrements. Ici un nom mène à une seule opportunité, le nom suffit.
4. **Open Salesforce record** : activez-le.
5. **Perform Salesforce actions** : autorisez toutes les actions rapides de l'objet, ou choisissez-en quelques-unes.

Il existe aussi des options pour des enregistrements de plusieurs orgs et pour une URL personnalisée avec des valeurs de la ligne.

La plupart des échecs viennent de l'ID. Si la recette a retiré Opportunity ID pour gagner de la place, l'action n'a rien à ouvrir. Gardez le champ ID dans le jeu de données même si aucun graphique ne l'affiche.
