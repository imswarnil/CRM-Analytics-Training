---
title: 'computeExpression : ajouter un champ dans un dataflow'
description: Ajoutez un nœud computeExpression et une instruction SAQL case pour numéroter vos étapes de vente, afin que les graphiques les trient dans l'ordre réel.
lang: fr
section: dataflows
number: 4
slug: how-to-add-a-computed-field
nav: Ajouter un champ calculé
icon: calculator
permalink: "/fr/dataflows/how-to-add-a-computed-field/"
video: fiVVRLc58Yw
start: 704.5
end: 894.3
moments:
- at: 704
  label: Choisir où placer le nœud
- at: 750
  label: Nommer le nœud, choisir sa source
- at: 764
  label: Ce que veut dire Merge with source
- at: 790
  label: Écrire le champ d'ordre des étapes
- at: 846
  label: Tester le SAQL avant de le coller
questions:
- q: Que fait Merge with source dans un nœud computeExpression ?
  a: Activé, la sortie a tous les champs d'entrée plus les nouveaux. Désactivé, seuls les nouveaux passent au nœud suivant.
- q: Pourquoi mettre une instruction case dans le dataflow et non dans le tableau de bord ?
  a: Elle est calculée une fois au chargement, et toute lentille et tout tableau de bord appliquent la même règle. Dans le tableau de bord, elle tournerait à chaque requête, copiée partout.
snippets:
- title: Numéroter les étapes de vente
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then "1. Qualification"
      when 'StageName' == "Needs Analysis" then "2. Needs Analysis"
      when 'StageName' == "Negotiation/Review" then "3. Negotiation"
      when 'StageName' == "Closed Won" then "4. Won"
      when 'StageName' == "Closed Lost" then "5. Lost"
      else "Other"
    end
links:
- title: 'Salesforce Ben : aperçu des transformations de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Un nœud computeExpression travaille sur une ligne à la fois. Ici, il ajoute un numéro à chaque nom d'étape, car les graphiques trient le texte par lettres et non par processus de vente.

1. Trouvez le dernier nœud avant le nœud register et retenez son nom. Il vous le faut à l'étape suivante.
2. Ajoutez un nœud compute expression et choisissez ce nœud comme source.
3. Laissez **Merge with source** activé, sinon vos champs d'origine disparaissent.
4. Ajoutez un champ, mettez son type sur Text et collez une expression `case`.
5. Enregistrez.

Placez le nœud après chaque augment dont vous utilisez les champs. Un champ du compte n'existe pas avant la jointure du compte.

La boîte ne vérifie pas votre SAQL. L'erreur n'apparaît qu'à l'exécution. Essayez d'abord l'expression dans l'éditeur SAQL d'une lentille, puis copiez-la.

Écrivez toujours un `else`, pour qu'une étape ajoutée l'an prochain ait quand même une valeur.
