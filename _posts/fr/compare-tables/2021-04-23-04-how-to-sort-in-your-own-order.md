---
title: Trier par ordre des étapes avec case
description: Donnez un numéro à chaque étape de vente avec case dans un tableau comparatif, triez sur cette colonne et masquez-la pour suivre votre processus de vente.
lang: fr
section: compare-tables
number: 4
slug: how-to-sort-in-your-own-order
nav: Ordre de tri personnalisé
icon: arrow-down-narrow-wide
permalink: "/fr/compare-tables/how-to-sort-in-your-own-order/"
video: N9PnO2TVC1o
start: 500.7
end: 858.1
moments:
- at: 500
  label: Le problème de l'ordre des étapes
- at: 531
  label: Grouper par étape, cloner le nombre
- at: 595
  label: Comment s'écrit une instruction case
- at: 634
  label: Numéroter chaque étape
- at: 702
  label: 'Guillemets : champs et valeurs'
- at: 727
  label: Trier sur la colonne et la masquer
- at: 789
  label: Recette, SAQL ou tableau comparatif ?
questions:
- q: Comment trier un graphique par étape de vente et non par nom ou montant ?
  a: Créez une colonne numérique d'ordre, avec une instruction case dans un tableau comparatif ou dans la recette. Triez dessus, puis masquez-la.
- q: Quand faut-il construire l'ordre de tri dans la recette ?
  a: Quand plusieurs tableaux de bord en ont besoin. La liste est maintenue à un seul endroit et une nouvelle étape s'ajoute une fois. Pour un seul graphique, le tableau comparatif suffit.
- q: En SAQL, quelle différence entre guillemets simples et doubles ?
  a: Les guillemets simples entourent les noms de champs, les doubles entourent les valeurs texte. Les nombres n'en ont pas.
snippets:
- title: Colonne d'ordre masquée
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then 1
      when 'StageName' == "Perception Analysis" then 2
      when 'StageName' == "Closed Won" then 3
      when 'StageName' == "Closed Lost" then 4
      else 5
    end
---
Un graphique peut se trier par sa mesure ou par l'alphabet. Les étapes de vente n'ont besoin d'aucun des deux : elles doivent suivre le processus de vente. Si l'ordre n'a pas été préparé dans la recette, une colonne masquée dans un tableau comparatif résout le problème.

1. Créez une requête groupée par étape, avec le nombre de lignes.
2. Retirez tout tri, passez en **Compare Table** et clonez le nombre.
3. Modifiez le clone et nommez-le Hidden Order.
4. Écrivez une instruction `case` qui donne un numéro à chaque étape.
5. Appliquez, puis triez cette colonne par ordre croissant.
6. Masquez la colonne et revenez au graphique à barres. L'ordre reste.

Mettez les noms de champs entre guillemets simples et les valeurs texte entre guillemets doubles. Tout `case` se termine par `end`.

Une étape oubliée tombe dans `else` : toutes les étapes oubliées ont alors le même numéro et apparaissent sans ordre clair. Si plusieurs tableaux de bord ont besoin de cet ordre, construisez-le dans la recette.
