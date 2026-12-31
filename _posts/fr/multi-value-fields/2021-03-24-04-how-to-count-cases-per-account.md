---
title: Ajouter le nombre de cases à chaque compte
nav: Cases par compte
description: Joignez les cases aux comptes avec Look Up Multiple Values, enregistrez le jeu de données et vérifiez. Comptes à gauche, cases à droite.
lang: fr
section: multi-value-fields
number: 4
slug: how-to-count-cases-per-account
icon: sigma
permalink: "/fr/multi-value-fields/how-to-count-cases-per-account/"
video: pjW57Q8pi70
start: 463.5
end: 716.2
moments:
- at: 463
  label: Comptes à gauche, cases à droite
- at: 505
  label: Définir les deux clés
- at: 560
  label: Choisir Look Up Multiple Values
- at: 573
  label: Enregistrer et exécuter
- at: 633
  label: Ne pas grouper sur le texte réuni
- at: 675
  label: Vérifier les chiffres
questions:
- q: Vous avez utilisé un lookup à valeur unique des comptes vers les cases. Que donnerait le compte ?
  a: Au plus 1 pour chaque compte, car une seule case correspondante est prise. L'opération multivaleur les additionne toutes.
- q: Un compte n'a aucune case. Qu'obtenez-vous après le lookup, et que faire ?
  a: Le champ est vide, pas 0. Remplacez le vide par 0 dans une étape suivante si vous voulez l'afficher ou calculer avec.
snippets:
- title: Le lookup multivaleur en nœud de dataflow
  lang: json
  code: |
    "Add_Cases_To_Accounts": {
      "action": "augment",
      "parameters": {
        "operation": "LookupMultiValue",
        "left": "Load_Accounts",
        "left_key": ["Id"],
        "relationship": "Cases",
        "right": "Add_Case_Count",
        "right_key": ["AccountId"],
        "right_select": ["CaseCount"]
      }
    }
---
Les cases montent maintenant sur leurs comptes.

1. Ajoutez un nœud **augment**.
2. **Left** (gauche) est le nœud des comptes, avec `Id` comme clé.
3. **Right** (droite) est le nœud qui a ajouté l'indicateur, avec `AccountId` comme clé.
4. Nommez la relation `Cases`.
5. Ne prenez du côté droit que le champ de comptage.
6. Réglez l'opération sur **Look Up Multiple Values**.
7. Ajoutez un nœud **register**, nommez le jeu de données, puis mettez à jour et exécutez le dataflow.

Pour vérifier, explorez le nouveau jeu, groupez par nom de compte et affichez la somme du compte des cases. Comparez deux ou trois comptes avec Salesforce.

C'est l'étape 6 qui fait fonctionner le tout. Avec l'opération par défaut, Look Up Single Value, le traitement finit sans erreur et chaque compte affiche au plus une case.

Dans une recette, vous le faites avec un nœud Join de type Lookup et son option de valeurs multiples. La règle gauche et droite reste : l'objet dont vous voulez une ligne passe en premier.
