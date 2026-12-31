---
title: Afficher l'étape précédente et la variation du montant
description: 'Créez trois champs computeRelative : étape précédente, statut hausse ou baisse et variation en pourcentage. Puis enregistrez le jeu et lancez.'
lang: fr
section: dataflows
number: 8
slug: how-to-show-the-previous-stage
nav: Étape précédente, écart
icon: trending-up
permalink: "/fr/dataflows/how-to-show-the-previous-stage/"
video: fiVVRLc58Yw
start: 1514.8
end: 1776.6
moments:
- at: 1514
  label: Étape précédente par un champ source
- at: 1587
  label: Hausse, baisse ou égal en SAQL
- at: 1613
  label: Ajouter une icône flèche au texte
- at: 1662
  label: Variation du montant en pourcentage
- at: 1715
  label: Enregistrer le jeu et lancer
questions:
- q: Quand utiliser un champ source et quand une expression SAQL dans computeRelative ?
  a: Un champ source pour copier une valeur d'une autre ligne. Une expression SAQL pour comparer ou calculer, par exemple current(Amount) moins previous(Amount).
- q: Comment écrire la variation en pourcentage depuis la ligne précédente ?
  a: "(current(Amount) - previous(Amount)) / previous(Amount) * 100. Mettez un défaut pour la première ligne, sans montant précédent."
snippets:
- title: Statut et variation en pourcentage
  lang: json
  code: |
    [
      {
        "name": "ChangeStatus",
        "label": "Change Status",
        "expression": {
          "saqlExpression": "case when current(Amount) > previous(Amount) then \"Up\" when current(Amount) < previous(Amount) then \"Down\" else \"No Change\" end",
          "type": "Text",
          "default": "No Change"
        }
      },
      {
        "name": "AmountChangePct",
        "label": "Amount Change %",
        "expression": {
          "saqlExpression": "(current(Amount) - previous(Amount)) / previous(Amount) * 100",
          "type": "Numeric",
          "scale": 2,
          "default": "0"
        }
      }
    ]
---
Chaque champ d'un nœud computeRelative est d'un de deux types.

**Champ source.** Vous copiez une valeur telle quelle. Pour l'étape précédente, choisissez le champ étape, mettez le décalage sur previous et « N/A » par défaut.

**Expression SAQL.** Vous comparez ou calculez. Entourez chaque champ de `current()` ou `previous()`.

- Le champ de statut est un `case` : plus qu'avant, hausse ; moins, baisse ; sinon, inchangé. Vous pouvez même coller un caractère flèche dans le texte.
- Le champ pourcentage prend la différence, la divise par l'ancien montant et multiplie par 100. Mettez le type sur Numeric et choisissez le nombre de décimales.

Le premier instantané de chaque affaire n'a pas de montant antérieur : mettez un défaut. Zéro est pratique dans les graphiques, mais il ressemble aussi à « inchangé ».

Terminez par un nœud register, puis mettez à jour, lancez et vérifiez quelques lignes à la main.
