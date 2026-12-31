---
title: Marquer une variation en hausse ou en baisse
nav: Monté ou descendu
description: Comparez une valeur à la ligne d'avant, marquez la variation Up, Down ou No change et traitez la première ligne, qui n'a rien à comparer.
lang: fr
section: recipes
number: 12
slug: how-to-label-a-change-up-or-down
icon: trending-up
permalink: "/fr/recipes/how-to-label-a-change-up-or-down/"
video: spvKiA4n-w4
start: 926.1
end: 1136.2
moments:
- at: 926
  label: Écart avec la ligne précédente
- at: 966
  label: Un case pour hausse ou baisse
- at: 1019
  label: Corriger l'erreur de nom de champ
- at: 1032
  label: Les null reçoivent un faux libellé
- at: 1044
  label: Tester null en premier
- at: 1081
  label: Ajouter la sortie et lancer
questions:
- q: Pourquoi le test de null doit-il venir en premier dans un case ?
  a: La première condition vraie gagne, et une comparaison avec null n'est jamais vraie. Sans le test, ces lignes tombent dans else et reçoivent un libellé faux.
- q: Comment trouver les opportunités dont le montant a baissé depuis le dernier instantané ?
  a: Comparez chaque montant au lag du montant, partitionné par opportunité et trié par date. Enregistrez le résultat en champ et filtrez.
snippets:
- title: Marquer le changement (formule multiligne)
  lang: text
  code: |
    case
      when lag(Amount) is null then 'N/A'
      when current(Amount) > lag(Amount) then 'Up'
      when current(Amount) < lag(Amount) then 'Down'
      else 'No change'
    end
---
Une fois la ligne d'avant lisible, vous pouvez dire ce qui s'est passé : le montant a-t-il monté ou baissé ?

Utilisez à nouveau une **Multiple row formula**, avec la même partition et le même ordre. Écrivez un `case` avec ces tests, dans cet ordre :

1. Aucune ligne avant : « N/A ».
2. Montant actuel plus haut : « Up ».
3. Montant actuel plus bas : « Down ».
4. Sinon : « No change ».

Le test de null doit être premier. La vidéo l'oublie au début, et la première ligne de chaque affaire reçoit un libellé alors qu'il n'y a rien à comparer.

Attention aussi au sens. La formule à l'écran fait montant précédent moins actuel. Si c'est sous zéro, le montant a **monté**, mais la vidéo le marque en baisse. Comparer directement les deux valeurs, comme dans l'extrait, expose moins à l'erreur.

Les noms de champs dans les formules sont sensibles à la casse ici : « amount » au lieu de « Amount » a donné une erreur. Prenez le nom dans la liste.

Vérifiez trois lignes à la main avant de lancer.
