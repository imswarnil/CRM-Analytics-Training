---
title: Lien vers un tableau de bord ou binding ?
description: Connect Data Sources échoue quand un champ n'existe que dans un jeu. Créez un lien vers un second tableau de bord, ou un binding si vous devez rester.
lang: fr
section: connect-datasets
number: 4
slug: link-or-binding
nav: Lien ou binding
icon: git-branch
permalink: "/fr/connect-datasets/link-or-binding/"
video: ohWr_sTvH3c
start: 511.9
end: 674.7
moments:
- at: 511
  label: Quand les connexions ne suffisent pas
- at: 528
  label: De quoi parle le tableau de bord ?
- at: 541
  label: Lien vers un tableau des produits
- at: 576
  label: Le champ doit exister des deux côtés
- at: 603
  label: Les bindings, la voie avancée
- at: 642
  label: Quel tableau de bord répond
questions:
- q: Quand utiliser un binding plutôt que Connect Data Sources ?
  a: Quand l'interaction dépasse la correspondance d'un même champ dans deux jeux. Par exemple changer un regroupement ou une mesure, ou filtrer une requête avec le résultat d'une autre.
- q: Pourquoi un clic sur une famille de produits ne filtre-t-il pas les opportunités par connexion ?
  a: 'La famille de produits appartient aux lignes de produits, pas à l''opportunité. Le jeu des opportunités n''a pas ce champ : il n''y a rien à faire correspondre.'
- q: Quel est le coût de nombreux bindings ?
  a: 'Ils vivent dans le code du tableau de bord : un admin ne les voit ni ne les modifie facilement, et une requête renommée peut les casser. Préférez un réglage standard ou un lien s''il suffit.'
snippets:
- title: Filtrer une requête par la sélection d'une autre
  lang: saql
  code: |
    q = load "OpportunityProducts";
    q = filter q by {{column(Industry_1.selection, ["Industry"]).asEquality("Account.Industry")}};
    q = group q by 'Product_Family';
    q = foreach q generate 'Product_Family' as 'Product_Family', sum('TotalPrice') as 'Total';
    q = order q by 'Total' desc;
---
Jusqu'ici les connexions vont dans un sens : on choisit un champ d'opportunité et les produits suivent. Puis un utilisateur veut l'inverse, cliquer sur une famille de produits et filtrer tout le reste. **Connect Data Sources** ne le peut pas, car le jeu des opportunités n'a pas de famille de produits. Les produits sont un niveau plus détaillé que les opportunités.

Vous avez deux choix.

**Un lien vers un autre tableau de bord.** Ajoutez un widget lien nommé Go to products, qui pointe vers un tableau de bord construit sur le jeu des produits. Ce jeu a aussi le secteur, l'État et les noms : ses graphiques se filtrent tous entre eux. Un admin peut l'entretenir sans code.

**Écrire un binding.** Un binding transmet une sélection ou un résultat d'une requête à une autre. Il peut faire le travail, mais quelqu'un doit le comprendre et l'entretenir.

Demandez-vous de quoi parle le tableau de bord. Si la question part d'un produit, elle a sa place sur le tableau des produits. Choisissez d'abord le lien, et n'utilisez un binding que si les utilisateurs doivent vraiment rester sur une page.
