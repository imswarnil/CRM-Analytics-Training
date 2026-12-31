---
title: Remplacer les null et mettre un tableau comparatif en graphique
description: Entourez une formule de coalesce pour afficher 0 au lieu d'un tiret, puis transformez le tableau en graphique combiné à deux axes sur le tableau de bord.
lang: fr
section: compare-tables
number: 3
slug: how-to-replace-nulls
nav: Null et graphique
icon: chart-column-big
permalink: "/fr/compare-tables/how-to-replace-nulls/"
video: N9PnO2TVC1o
start: 311.1
end: 497.9
moments:
- at: 311
  label: Voir la formule de la colonne
- at: 337
  label: Remplacer le tiret par un zéro
- at: 387
  label: Passer en graphique combiné
- at: 423
  label: Le placer sur le tableau de bord
- at: 452
  label: Couleurs, légende et deux axes
questions:
- q: Que fait coalesce en SAQL ?
  a: Il renvoie la première valeur non null de sa liste. Par exemple, coalesce(sum(Amount), 0) donne 0 quand un groupe n'a pas de montant.
- q: Quand est-ce une erreur de remplacer null par zéro ?
  a: Quand null veut dire inconnu ou impossible. Un premier mois à 0 % ressemble à une absence de changement, alors qu'il n'y avait rien à comparer.
snippets:
- title: Formule de tableau comparatif avec zéro pour null
  lang: text
  code: 'coalesce((A - B) / B, 0)

    '
---
Quand vous choisissez une fonction toute prête, le tableau comparatif écrit la formule pour vous. Rouvrez la colonne pour la lire et la modifier.

Le premier mois affiche un tiret, qui veut dire null. Pour afficher zéro, mettez toute la formule dans `coalesce( ... , 0)`. Il renvoie la première valeur qui n'est pas null. Vous pouvez ajouter `round` de la même façon. Vérifiez les parenthèses si la formule donne une erreur.

Vous n'êtes pas bloqué avec un tableau. Revenez aux graphiques et choisissez un **graphique combiné** (combo chart), le montant en colonnes et la variation en courbe.

1. Appuyez sur **Done** pour enregistrer la requête.
2. Faites glisser la requête sur le canevas. Elle devient d'elle-même un graphique combiné.
3. Définissez le fond, placez la légende en haut et masquez son en-tête.
4. Dans les réglages du graphique, essayez l'option **dual axis** (double axe).

Les deux axes comptent ici. Un montant en millions et un petit pourcentage ne peuvent pas partager une échelle, car la courbe resterait plate en bas.
