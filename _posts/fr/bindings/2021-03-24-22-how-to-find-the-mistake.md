---
title: 'Déboguer un binding : crochet manquant et autres erreurs'
description: 'Le nouveau binding de résultat affiche une erreur. Une méthode calme pour le vérifier : ID de requête, noms de champs, guillemets et crochets.'
lang: fr
section: bindings
number: 22
slug: how-to-find-the-mistake
nav: Trouver l'erreur
icon: search
permalink: "/fr/bindings/how-to-find-the-mistake/"
video: _PUHjhqmH9I
start: 495.1
end: 710.0
moments:
- at: 495
  label: Le premier test échoue
- at: 511
  label: Vérifier les noms
- at: 568
  label: Trouver le crochet manquant
- at: 601
  label: Le filtre marche
- at: 629
  label: L'ajouter à chaque graphique
- at: 655
  label: Surveiller lignes et vitesse
questions:
- q: Un binding affiche une erreur. Dans quel ordre le vérifier ?
  a: D'abord l'ID de requête, puis les noms de champs, les guillemets et crochets, enfin la forme attendue. Comparer avec un binding qui marche est le test le plus rapide.
- q: Vous avez ajouté un binding de résultat à un graphique. Pourquoi les autres ne réagissent-ils pas ?
  a: Le binding est un filtre dans une requête. Chaque requête qui doit suivre le clic a besoin de sa copie.
snippets:
- title: L'erreur et la correction
  lang: js
  code: |
    // the square bracket after the field is not closed
    column(Result_Step_1.result, ["Opportunity.Name").asObject()

    // correct
    column(Result_Step_1.result, ["Opportunity.Name"]).asObject()
links:
- title: Erreurs d'interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
Le binding est saisi à la main et le widget affiche une erreur. Cela arrive à tout le monde. Vérifiez dans un ordre fixe au lieu de changer des choses au hasard :

1. **L'ID de requête.** Cherchez-le dans le fichier. Si la seule occurrence est votre binding, l'ID est faux.
2. **Les noms de champs.** Comparez-les à la requête source, majuscules et points compris.
3. **Les guillemets.** Dans le JSON, chacun veut une barre oblique inverse.
4. **Les crochets.** La fonction `column` demande un crochet et une parenthèse fermants à la fin, avant `.asObject()`. L'un manquait ici.

Après correction, un clic sur « Accessories » ne montre que les secteurs ayant des affaires avec des accessoires.

Cela ne marche que pour un graphique. Copiez le filtre dans chaque requête d'opportunités qui doit suivre le clic.

N'en ajoutez pas trop. Chaque clic exécute d'abord la requête cachée puis les graphiques, et les utilisateurs sentent l'attente. Une requête cachée peut servir plusieurs graphiques.
