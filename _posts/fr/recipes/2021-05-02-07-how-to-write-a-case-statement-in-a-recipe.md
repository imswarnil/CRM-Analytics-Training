---
title: 'Instruction case dans une recette : écart de dates avec dates vides'
nav: Formule avec case
description: Écrivez datediff en formule personnalisée, ajoutez un case pour compter jusqu'à aujourd'hui sans date de clôture, et réglez le type de sortie et le défaut.
lang: fr
section: recipes
number: 7
slug: how-to-write-a-case-statement-in-a-recipe
icon: split
permalink: "/fr/recipes/how-to-write-a-case-statement-in-a-recipe/"
video: RwAjt3m4uBU
start: 1241.6
end: 1427.8
moments:
- at: 1241
  label: Écrire datediff en formule
- at: 1274
  label: Un case pour une date de clôture vide
- at: 1341
  label: La branche else
- at: 1371
  label: Type de sortie et valeur par défaut
questions:
- q: Dans quel ordre donner les dates à datediff dans une recette ?
  a: La date de fin d'abord, puis celle de début. Si vous les inversez, les nombres sont négatifs.
- q: Pourquoi tester une date de clôture vide ne suffit-il pas pour trouver les opportunités ouvertes ?
  a: 'Salesforce exige une date de clôture sur chaque opportunité : les ouvertes ont une date prévue. Utilisez IsClosed pour savoir si l''affaire est finie.'
snippets:
- title: Âge en jours, les affaires ouvertes comptent jusqu'à maintenant
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
---
Une formule personnalisée permet d'ajouter des conditions que l'option Date Difference n'a pas.

`datediff` prend la date de fin d'abord et la date de début ensuite. `now()` est aujourd'hui. Une instruction `case` choisit la date de fin à utiliser :

1. Ouvrez **Custom Formula** dans une transformation.
2. Écrivez `case when` la date de clôture est null, alors les jours de la date de création à `now()`.
3. Dans `else`, prenez les jours de la date de création à la date de clôture.
4. Réglez le type de sortie sur nombre. Les décimales sont inutiles.
5. Nommez le champ et cliquez sur Apply.

**Valeur par défaut.** Laissez-la vide si les valeurs manquantes doivent rester visibles. Un zéro ressemble à une affaire close le premier jour.

**Ce qui peut mal tourner.** Sur les opportunités standard, la date de clôture n'est jamais vide, car elle contient la date prévue. Testez plutôt l'indicateur de clôture, comme dans l'extrait.
