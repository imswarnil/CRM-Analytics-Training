---
title: Partitionner et trier les lignes dans computeRelative
description: computeRelative répond faux si les lignes ne sont pas groupées et triées. Chargez un jeu CSV avec edgemart, partitionnez par opportunité et triez par date.
lang: fr
section: dataflows
number: 7
slug: how-to-partition-and-sort-rows
nav: Partition et tri
icon: list-ordered
permalink: "/fr/dataflows/how-to-partition-and-sort-rows/"
video: fiVVRLc58Yw
start: 1309.2
end: 1514.8
moments:
- at: 1309
  label: Pourquoi l'ordre des lignes compte
- at: 1332
  label: Créer un dataflow séparé
- at: 1343
  label: Charger le jeu CSV avec edgemart
- at: 1402
  label: Choisir la partition et le tri
- at: 1443
  label: Voir le résultat dans un tableur
questions:
- q: Que font partition by et order by dans computeRelative ?
  a: 'Partition by réunit les lignes d''un même élément, comme une opportunité. Order by les trie dans ce groupe : précédente et suivante ont alors un sens.'
- q: Que renvoie previous() pour la première ligne d'une partition ?
  a: 'Il n''y a pas de ligne avant : null ou votre valeur par défaut. Il ne prend jamais une ligne d''une autre partition.'
snippets:
- title: Grouper par opportunité, la plus ancienne d'abord
  lang: json
  code: |
    {
      "Add_Previous_Values": {
        "action": "computeRelative",
        "parameters": {
          "source": "Load_Snapshots",
          "partitionBy": ["OpportunityId"],
          "orderBy": [
            { "name": "SnapshotDate", "direction": "asc" }
          ],
          "computedFields": [
            {
              "name": "PrevStage",
              "label": "Previous Stage",
              "expression": {
                "sourceField": "Stage",
                "offset": "previous()",
                "default": "N/A"
              }
            }
          ]
        }
      }
    }
---
« Précédente » ne veut rien dire tant que les lignes ne sont pas en ordre. Le fichier importé est trié par mois : la ligne au-dessus d'une opportunité appartient à une autre. Corrigez cela avant d'ajouter un champ.

1. Créez un nouveau dataflow pour cet exercice.
2. Ajoutez un nœud edgemart et choisissez le jeu CSV. Il n'a pas été construit dans ce dataflow, il faut donc le charger.
3. Ajoutez un nœud computeRelative avec ce nœud comme source.
4. Mettez **Partition by** sur l'opportunité.
5. Mettez **Order by** sur la date d'instantané, croissante.

Pensez au tri d'un tableur. Toutes les lignes de la première opportunité se réunissent, la plus ancienne en haut, puis celles de la deuxième.

La première ligne de chaque groupe n'a rien avant elle. Donnez au champ un défaut comme « N/A », pour qu'il ne reste pas vide.

Notre fichier utilise le nom de l'opportunité. Avec de vraies données, utilisez l'ID d'enregistrement, car deux affaires peuvent porter le même nom et seraient mêlées dans un groupe.
