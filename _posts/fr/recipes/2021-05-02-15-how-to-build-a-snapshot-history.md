---
title: Construire un historique avec un nœud Append
nav: Ajouter et purger
description: Lancez la recette une fois pour créer le jeu d'historique, puis ajoutez-y chaque copie. Planifiez et supprimez les vieilles lignes à temps.
lang: fr
section: recipes
number: 15
slug: how-to-build-a-snapshot-history
icon: layers
permalink: "/fr/recipes/how-to-build-a-snapshot-history/"
video: ZjndHJc6UHs
start: 317.2
end: 620.3
moments:
- at: 317
  label: Lancer une fois pour créer le jeu
- at: 372
  label: Charger l'historique en entrée
- at: 438
  label: Append, pas jointure
- at: 488
  label: Faire correspondre les champs
- at: 515
  label: Planifier les instantanés
- at: 570
  label: Supprimer les vieilles lignes
questions:
- q: Pourquoi ajouter les instantanés à la suite et non les joindre ?
  a: Chaque instantané est le même ensemble à une autre date. Ils vont les uns sous les autres en nouvelles lignes. Une jointure les mettrait côte à côte en colonnes.
- q: La recette d'instantané a tourné deux fois aujourd'hui. Quel effet ?
  a: Les lignes du jour sont deux fois dans l'historique, les sommes de cette date sont doublées. Retirez une copie et lancez seulement par calendrier.
- q: Comment ne garder qu'un an d'historique ?
  a: Lancez selon un calendrier une seconde recette qui lit l'historique, filtre sur la date d'instantané et enregistre sous le même nom de jeu.
links:
- title: 'Salesforce Blogger : bonnes pratiques de la plateforme de données CRM Analytics'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
Le jeu d'historique ne peut pas être une entrée avant d'exister. On construit donc en deux temps.

**Premier tour.** Lire la source, ajouter la date d'instantané et écrire un nouveau jeu. Lancez une fois.

**Second tour.** Modifiez la même recette :

1. Ajoutez le nouveau jeu d'historique en seconde entrée.
2. Reliez les deux avec **Append**, pas Join.
3. Vérifiez que chaque champ est sous son partenaire.
4. Laissez le nom de sortie, pour enregistrer anciennes et nouvelles lignes ensemble.
5. Enregistrez sans lancer. Aujourd'hui y est déjà.
6. Planifiez à partir de demain.

Avec 500 lignes le premier jour et 400 le second, l'historique en a 900.

Le nombre de lignes est le risque. Filtrez de temps en temps sur la date d'instantané et gardez par exemple un an.

Depuis la vidéo, le nœud Output offre un choix **Existing Dataset** qui ajoute des lignes directement. Une double exécution donne quand même des doublons.
