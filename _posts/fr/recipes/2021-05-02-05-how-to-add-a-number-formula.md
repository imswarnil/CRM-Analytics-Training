---
title: Ajouter une formule numérique et masquer des colonnes
nav: Formule numérique
description: Soustrayez un montant d'un autre avec une formule, réglez précision et échelle, et masquez dans l'onglet Columns les champs inutiles au jeu.
lang: fr
section: recipes
number: 5
slug: how-to-add-a-number-formula
icon: calculator
permalink: "/fr/recipes/how-to-add-a-number-formula/"
video: RwAjt3m4uBU
start: 935.3
end: 1117.7
moments:
- at: 935
  label: Les deux montants à comparer
- at: 953
  label: Écrire la formule personnalisée
- at: 989
  label: Choisir la précision
- at: 1030
  label: Échelle et valeur par défaut
- at: 1068
  label: Masquer et afficher des champs
questions:
- q: Amount moins InvoiceAmount est vide sur certaines lignes. Pourquoi ?
  a: 'L''un des champs est null, par exemple car le lookup n''a rien trouvé. Un calcul avec null donne null : remplacez d''abord les null si zéro est la bonne valeur.'
- q: Comment savoir d'où vient un champ dans une recette ?
  a: Ouvrez l'onglet Columns du nœud. Il liste chaque champ avec sa source, utile quand deux entrées ont des noms proches.
links:
- title: 'Salesforce Blogger : bonnes pratiques de la plateforme de données CRM Analytics'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
Le lookup a mis deux montants sur chaque ligne : celui de Salesforce et celui du fichier de factures. Vous voulez maintenant l'écart.

1. Sélectionnez la colonne montant et ouvrez **Custom Formula**.
2. Commencez à saisir un nom de champ et prenez-le dans les suggestions. Soustrayez le montant externe.
3. Mettez le type de sortie sur nombre.
4. Fixez la **précision**, le nombre total de chiffres, et l'**échelle**, les chiffres après la virgule.
5. Nommez le champ et cliquez sur Apply.

Choisissez une précision réaliste. Sur des centaines de millions de lignes, des chiffres en trop coûtent de la place. Trop peu est pire, car un grand nombre ne rentre plus. Pensez à la plus grande valeur possible, puis ajoutez un peu de marge.

L'onglet **Columns** liste les champs et leur origine. Masquez ceux qu'aucun tableau de bord n'utilisera. Ils quittent le jeu final, mais on peut les réafficher à tout moment.
