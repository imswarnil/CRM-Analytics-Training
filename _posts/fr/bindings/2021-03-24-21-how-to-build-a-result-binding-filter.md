---
title: Construire un filtre à binding de résultat pas à pas
description: Créez la requête cachée, ajoutez un filtre modèle au graphique cible, puis remplacez ses valeurs par un binding sur le résultat de la requête cachée.
lang: fr
section: bindings
number: 21
slug: how-to-build-a-result-binding-filter
nav: Ajouter le filtre
icon: list-tree
permalink: "/fr/bindings/how-to-build-a-result-binding-filter/"
video: _PUHjhqmH9I
start: 189.6
end: 495.4
moments:
- at: 189
  label: Créer la requête cachée
- at: 225
  label: Vérifier qu'un clic ne fait rien
- at: 266
  label: Ajouter un filtre modèle
- at: 311
  label: Copier le filtre et le retirer
- at: 358
  label: Le coller dans la bonne requête
- at: 399
  label: Écrire le binding
questions:
- q: Dans un filtre à binding de résultat, quel nom de champ vient en premier ?
  a: Le champ de la requête filtrée. Le champ dans la fonction column appartient à la requête cachée, et les deux noms peuvent différer.
- q: Pourquoi ajouter un filtre normal avant d'écrire le binding ?
  a: Le concepteur écrit le bon JSON pour vous. Vous ne remplacez ensuite que les valeurs, en gardant crochets et opérateur.
snippets:
- title: Le filtre sur le graphique d'opportunités
  lang: json
  code: |
    "filters": [
      [
        "Name",
        "{{column(Result_Step_1.result, [\"Opportunity.Name\"]).asObject()}}",
        "in"
      ]
    ]
---
Le JSON d'un filtre se rate facilement : laissez le concepteur écrire la première version.

1. Créez une requête sur le jeu des produits, groupée par nom d'opportunité. Nommez-la par exemple `Result_Step` et laissez-la hors de la page.
2. Ouvrez le graphique cible, ajoutez un filtre sur le nom d'opportunité et choisissez n'importe quelle valeur.
3. Ouvrez le JSON et copiez la partie `filters` de cette requête.
4. Annulez, pour que le filtre d'essai ne soit pas enregistré.
5. Rouvrez le JSON, trouvez la requête cible et collez-y le filtre.
6. Remplacez la liste de valeurs par le binding.

Regardez les deux noms de champs. Dans le jeu des opportunités, le champ est `Name`. Dans celui des produits, la même information est `Opportunity.Name`. Le premier est le champ filtré, le second la source des valeurs.

L'ID d'enregistrement de l'opportunité serait un champ plus sûr que le nom si vous l'avez, car deux opportunités peuvent avoir le même nom.
