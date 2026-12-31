---
title: Nettoyer les jeux de données et nœuds de dataflow inutilisés
nav: Nettoyer les traitements
description: Les vieux jeux de données tournent encore dans vos dataflows et coûtent temps et lignes. Trouvez les inutilisés, sauvegardez, puis supprimez leurs nœuds.
lang: fr
section: best-practices
number: 3
slug: how-to-clean-up-unused-datasets
icon: trash-2
permalink: "/fr/best-practices/how-to-clean-up-unused-datasets/"
video: U0hTmWpG_1g
start: 227.9
end: 333.4
moments:
- at: 227
  label: Utiliser plusieurs traitements
- at: 254
  label: Les vieux nœuds tournent encore
- at: 266
  label: Trouver les jeux inutilisés
- at: 292
  label: Un rôle clair par jeu de données
- at: 321
  label: Connaître les limites
questions:
- q: Votre dataflow de nuit dure trois heures. Où regarder d'abord ?
  a: Dans le détail du traitement dans le moniteur, pour voir les nœuds les plus longs. Supprimez ensuite les nœuds des jeux inutilisés, retirez les champs superflus et séparez le reste en plusieurs traitements.
- q: Vous supprimez un jeu de données, et le lendemain il revient. Pourquoi ?
  a: La recette ou le dataflow l'écrit toujours. Retirez d'abord du traitement le nœud de sortie ou d'enregistrement, puis supprimez le jeu de données.
---
Les premiers mois d'un projet, vous créez beaucoup de jeux de données pour essayer. Ensuite vous en utilisez cinq, et les quinze autres tournent encore chaque nuit. Ils prennent du temps et leurs lignes comptent dans votre limite.

Un nettoyage se passe ainsi :

1. Dans Data Manager, ouvrez la liste des jeux de données et regardez la date de dernière requête de chacun.
2. Notez ceux que personne n'a utilisés depuis longtemps.
3. Demandez aux propriétaires. Un rapport de fin d'année peut sembler inutilisé en juin.
4. Téléchargez le dataflow comme sauvegarde.
5. Trouvez les nœuds qui construisent ces jeux de données et supprimez-les.
6. Lancez le traitement et comparez la durée.

Supprimez le nœud, pas seulement le jeu de données. Si le nœud reste, l'exécution suivante recrée le jeu de données.

Utilisez plusieurs petits traitements, pour que chacun ait son propre calendrier. Décidez de quoi parle chaque jeu de données. Mettez dans tous les clés communes, comme l'Id du compte, pour qu'un tableau de bord puisse les relier.
