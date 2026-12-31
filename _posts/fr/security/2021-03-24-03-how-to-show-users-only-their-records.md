---
title: 'Prédicat de sécurité : chacun ne voit que ses enregistrements'
nav: Ses propres lignes
description: 'Un prédicat de sécurité est un filtre appliqué à chaque requête. Comparez l''Id du propriétaire à l''utilisateur connecté : chacun ne voit que ses lignes.'
lang: fr
section: security
number: 3
slug: how-to-show-users-only-their-records
icon: user-lock
permalink: "/fr/security/how-to-show-users-only-their-records/"
video: bMAmFPI1qLY
start: 280.2
end: 397.7
moments:
- at: 280
  label: Où vit le prédicat
- at: 301
  label: Apprendre de l'application Sales
- at: 326
  label: Un filtre fixe
- at: 338
  label: Seulement vos enregistrements
- at: 367
  label: Qui voit quelle ligne
questions:
- q: Comment un prédicat de sécurité décide-t-il quelles lignes un utilisateur reçoit ?
  a: C'est un filtre enregistré sur le jeu et ajouté à chaque requête. Une ligne n'est renvoyée que si la condition est vraie pour l'utilisateur qui demande.
- q: Vous avez changé le prédicat dans le dataflow, mais rien n'a changé sur le jeu. Pourquoi ?
  a: Le prédicat du traitement ne sert qu'à la première création du jeu. Ensuite, il faut le modifier sur le jeu lui-même.
snippets:
- title: Seul le propriétaire voit la ligne
  lang: text
  code: '''OwnerId'' == "$User.Id"

    '
- title: 'Un filtre fixe : tous voient un pays'
  lang: text
  code: '''BillingCountry'' == "Hungary"

    '
links:
- title: 'Salesforce : guide de sécurité Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Un prédicat de sécurité est un filtre du jeu de données que personne ne peut désactiver. Toute lentille et tout tableau de bord qui lit le jeu le reçoit.

Pour en voir ou modifier un, modifiez le jeu et cherchez le champ de prédicat de sécurité. Si vous avez l'application Sales Analytics, ouvrez un de ses jeux. Ils contiennent des exemples fonctionnels dont vous pouvez apprendre.

Il y en a deux sortes simples :

- **Un filtre fixe.** Tout le monde ne voit que certaines lignes, par exemple un pays. C'est rare.
- **La propriété des enregistrements.** Le `OwnerId` de la ligne est comparé à l'Id de la personne connectée. Si vous possédez deux opportunités, vous en voyez deux, et si vous n'en possédez aucune, vous n'en voyez aucune.

La valeur `$User.Id` est remplie pour chaque utilisateur à l'exécution : une seule ligne marche pour tous.

Un piège : quand le jeu existe, un nouveau prédicat dans la recette ou le dataflow n'a aucun effet. Changez-le sur le jeu, et aussi dans le traitement.
