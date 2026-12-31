---
title: Choisir l'objet racine d'un jeu de données
nav: Objet racine
description: L'objet racine décide ce qu'est une ligne d'un jeu de données CRM Analytics. Partez de l'objet le plus détaillé et remontez vers ses parents.
lang: fr
section: technical-terms
number: 1
slug: how-to-choose-the-root-object
icon: git-branch
permalink: "/fr/technical-terms/how-to-choose-the-root-object/"
video: gIba679YfL0
start: 33.3
end: 137.8
moments:
- at: 33
  label: De quoi parle ce jeu de données ?
- at: 57
  label: Apporter les champs de lookup
- at: 98
  label: La racine fixe le niveau de détail
- at: 124
  label: Quand un objet est introuvable
questions:
- q: Que signifie le niveau de détail d'un jeu de données ?
  a: C'est ce que représente une ligne, par exemple une opportunité ou une ligne de produit. L'objet racine le fixe, et tous les comptes et sommes en dépendent.
- q: Vous partez de Account et ne pouvez pas ajouter Opportunity. Quelle est l'erreur ?
  a: 'Vous êtes parti trop haut. Les relations se suivent de l''enfant vers le parent : partez de Opportunity et apportez les champs du compte.'
---
Avant de créer un jeu de données, complétez une phrase : « Une ligne de ce jeu est un(e) ... ». Le mot à la fin est votre objet racine.

Si la question métier porte sur les opportunités, la racine est Opportunity. Si elle porte sur ce qui a été vendu, la racine est le produit d'opportunité. De la racine, vous remontez vers les parents et ajoutez leurs champs, comme le nom du compte, le secteur et le propriétaire.

Cela vous donne le **niveau de détail** (grain). Il est difficile à changer plus tard, car chaque graphique construit sur le jeu en dépend.

Un signe utile : vous partez de Account et ne trouvez pas Opportunity dans la liste. La liste ne montre que les parents de l'objet choisi. Vous êtes parti trop haut : revenez en arrière et commencez par l'objet du dessous.

Ajoutez dès maintenant les champs de lookup dont vous pensez avoir besoin. On peut ajouter un champ plus tard dans la recette ou le dataflow, mais la personne qui crée le tableau de bord n'y a pas toujours accès.
