---
title: Trier les étapes dans votre ordre avec une recette
nav: Tri personnalisé
description: Les graphiques trient les étapes de A à Z. Mettez un numéro devant chacune avec une formule case, et l'entonnoir suit votre processus de vente.
lang: fr
section: recipes
number: 8
slug: how-to-sort-stages-in-your-own-order
icon: list-ordered
permalink: "/fr/recipes/how-to-sort-stages-in-your-own-order/"
video: RwAjt3m4uBU
start: 1431.8
end: 1592.2
moments:
- at: 1431
  label: Pourquoi A à Z est faux pour les étapes
- at: 1465
  label: Ouvrir une formule personnalisée
- at: 1479
  label: Une ligne par étape
- at: 1529
  label: Else attrape les autres étapes
- at: 1569
  label: Vérifier la nouvelle colonne
questions:
- q: Comment montrer les étapes de vente dans l'ordre du processus ?
  a: Créez dans la recette un champ qui met un numéro devant chaque nom d'étape, puis groupez et triez sur ce champ.
- q: Pourquoi écrire 01 et non 1 devant une étape ?
  a: Le champ est du texte, trié caractère par caractère. Avec dix valeurs ou plus, « 10 » passerait avant « 2 ». Deux chiffres l'évitent.
snippets:
- title: Étapes avec un numéro devant
  lang: text
  code: |
    case
      when StageName = 'Prospecting' then '01 - Prospecting'
      when StageName = 'Qualification' then '02 - Qualification'
      when StageName = 'Closed Won' then '03 - Closed Won'
      else '99 - Not mapped'
    end
---
Un entonnoir doit aller de la première à la dernière étape. Un graphique ignore votre processus de vente : il trie par lettres ou par taille.

La solution est un nouveau champ texte avec la position devant le nom : « 01 - Prospecting », « 02 - Qualification » et ainsi de suite. Trié de A à Z, il donne partout le bon ordre.

1. Sélectionnez la colonne étape et ouvrez **Custom Formula**.
2. Écrivez un `case` avec un `when` par étape. Utilisez le nom API du champ, `StageName`, pas son libellé.
3. Ajoutez un `else` pour tout ce que vous n'avez pas listé.
4. Mettez le type de sortie sur texte, nommez le champ et cliquez sur Apply.

Copiez les noms d'étapes depuis Salesforce Setup. Une seule lettre différente envoie les lignes dans `else`.

Le point faible est l'entretien. Une étape ajoutée l'an prochain tombe dans « Other » tant que vous ne modifiez pas la recette. Mettez-y un libellé clair, comme « 99 - Not mapped », pour voir le trou.
