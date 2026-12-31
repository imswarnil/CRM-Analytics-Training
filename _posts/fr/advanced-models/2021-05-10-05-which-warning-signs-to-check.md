---
title: Deux signes d'alerte après l'ajout de colonnes à une story
nav: Repérer les alertes
description: Une durée bien plus longue et des effets qui changent de signe signalent un problème avec les nouvelles colonnes. Voyez quoi comparer entre deux stories.
lang: fr
section: advanced-models
number: 5
slug: which-warning-signs-to-check
icon: bell-ring
permalink: "/fr/advanced-models/which-warning-signs-to-check/"
video: OIrIw3kVJ9c
start: 622.7
end: 716.2
moments:
- at: 622
  label: L'exécution dure bien plus longtemps
- at: 661
  label: Le premier insight est le même
- at: 674
  label: L'Allemagne passe du plus au moins
- at: 699
  label: Quand un changement est normal
questions:
- q: Un coefficient change de signe quand vous ajoutez une colonne. Qu'en conclure ?
  a: 'La nouvelle colonne partage sans doute de l''information avec l''ancienne : le modèle a réparti l''effet entre elles. Vérifiez leur lien avant de croire l''un ou l''autre.'
- q: Pourquoi une story avec trois colonnes de plus examine-t-elle bien plus que trois choses ?
  a: 'Elle teste aussi les paires. Chaque nouvelle colonne est combinée à toutes les autres : le nombre d''effets possibles croît vite.'
---
La seconde story n'a que trois colonnes de plus, mais met bien plus de temps. C'est le premier signe.

Un peu plus de temps est attendu. Einstein Discovery teste aussi chaque nouvelle colonne avec chaque ancienne, ce qui ajoute beaucoup de combinaisons. Un très grand bond après un petit changement, c'est différent : lisez la story avec prudence.

Le second signe est dans les chiffres. La région reste le premier insight avec les mêmes 2,1 % : les nouvelles colonnes ne sont pas plus fortes que ce que vous aviez. Mais l'effet de l'Allemagne seule était d'environ +2 avant, il est maintenant de -3,6.

Les effets peuvent bouger quand une meilleure colonne explique la même chose. Un petit mouvement est acceptable. Passer du plus au moins ne s'ignore pas.

Une habitude simple aide : gardez l'ancienne story ouverte à côté de la nouvelle. Comparez la durée, l'ordre des insights et deux ou trois effets connus. Cherchez ensuite la cause.
