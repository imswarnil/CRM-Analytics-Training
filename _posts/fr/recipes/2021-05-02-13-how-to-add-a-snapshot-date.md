---
title: Planifier un instantané et ajouter une date
nav: Date d'instantané
description: Choisissez entre l'application modèle d'instantané et votre recette, puis datez chaque ligne avec la date d'exécution pour distinguer les copies.
lang: fr
section: recipes
number: 13
slug: how-to-add-a-snapshot-date
icon: camera
permalink: "/fr/recipes/how-to-add-a-snapshot-date/"
video: ZjndHJc6UHs
start: 11.8
end: 216.9
moments:
- at: 11
  label: Ce que l'on construit
- at: 28
  label: Le modèle d'application d'instantané
- at: 76
  label: Charger le jeu quotidien
- at: 126
  label: Tourner sur son propre calendrier
- at: 169
  label: Ajouter la date d'instantané
questions:
- q: Quand créer des instantanés dans une recette plutôt qu'avec le modèle ?
  a: 'Quand il faut du contrôle : jointures, vos filtres, champs en plus ou votre règle de suppression. Pour un simple historique de quelques champs, le modèle est plus rapide.'
- q: Le jeu source s'actualise chaque heure. À quelle fréquence lancer la recette d'instantané ?
  a: Aussi souvent que le métier veut un point dans la tendance, souvent une fois par jour ou semaine. Elle a son calendrier et ne suit pas la source.
snippets:
- title: 'Date d''instantané (sortie : date et heure)'
  lang: text
  code: 'now()

    '
---
Un jeu montre l'état actuel. Pour voir le pipeline du mois dernier, il faut enregistrer des copies au fil du temps.

Il y a deux façons. **L'application modèle :** choisissez Create, puis App, et cherchez le modèle d'instantané. Il demande quel jeu ou objet copier, quels champs et combien de temps les garder, et fournit aussi un tableau de bord. Essayez-le d'abord.

**Votre recette :** plus de travail, mais vous décidez de tout.

1. Créez une recette qui lit le jeu à suivre.
2. Ajoutez un nœud Transform avec une formule personnalisée qui renvoie l'heure d'exécution, `now()`. Mettez le type de sortie sur date et heure.
3. Appelez le champ « Snapshot Date ». Chaque ligne porte le jour de sa copie.

Gardez cette recette séparée de celle qui construit le jeu. La source peut s'actualiser dix fois par jour pendant que vous gardez une copie.

Décidez de la fréquence avant de commencer. Impossible de revenir enregistrer un jour manqué.
