---
title: 'Syntaxe d''un prédicat de sécurité : guillemets et espaces'
nav: Syntaxe du prédicat
description: Guillemets simples pour le champ, doubles pour la valeur, un espace de chaque côté de l'opérateur. Les règles qui évitent les erreurs de prédicat.
lang: fr
section: security
number: 6
slug: how-to-write-a-security-predicate
icon: quote
permalink: "/fr/security/how-to-write-a-security-predicate/"
video: bMAmFPI1qLY
start: 603.5
end: 674.8
moments:
- at: 603
  label: À quoi ressemble le chemin des rôles
- at: 632
  label: Espaces, guillemets et échappements
- at: 645
  label: Trouver le guide de sécurité
questions:
- q: Pourquoi le prédicat 'Amount'>100 échoue-t-il ?
  a: Il faut au moins un espace de chaque côté de l'opérateur. La forme correcte est 'Amount' > 100.
- q: Comment tester un prédicat de sécurité avant que les utilisateurs voient le jeu ?
  a: Connectez-vous avec des profils variés, comme un commercial, un manager et une personne sans enregistrements, et comparez leurs nombres de lignes avec Salesforce.
snippets:
- title: Le même prédicat à deux endroits
  lang: text
  code: |
    On the dataset's edit page:
    'OwnerId' == "$User.Id"

    Inside dataflow JSON:
    "rowLevelSecurityFilter": "'OwnerId' == \"$User.Id\""
- title: Deux conditions avec parenthèses
  lang: text
  code: '(''Amount'' > 4000 || ''StageName'' == "Closed Won") && ''Region'' == "EMEA"

    '
links:
- title: 'Salesforce : guide de sécurité Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Les prédicats sont courts, et un caractère manquant les casse. Voici les règles les plus importantes :

- Le nom de champ va entre **guillemets simples**, une valeur texte entre **guillemets doubles**.
- Mettez un **espace** de chaque côté de `==`, `>`, `&&` et `||`.
- Toute l'expression est **sensible à la casse** : noms de champs et valeurs.
- Elle ne peut pas dépasser 5 000 caractères.
- Une apostrophe dans un nom doit être précédée d'une barre oblique inverse.

Quand vous écrivez le prédicat dans le JSON d'un dataflow, il est à l'intérieur d'un texte déjà entre guillemets doubles. Les guillemets intérieurs ont alors besoin d'une barre oblique inverse. Sur la page de modification du jeu, non : une ligne copiée d'un endroit à l'autre doit être adaptée.

Une erreur n'est pas toujours signalée à l'enregistrement. Les utilisateurs peuvent être les premiers à la rencontrer, sous forme d'erreur sur chaque graphique. Ouvrez donc une lentille sur le jeu juste après chaque changement.

La liste complète des opérateurs figure à la fin du guide de sécurité Salesforce.
