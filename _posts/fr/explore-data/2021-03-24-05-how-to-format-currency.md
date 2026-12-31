---
title: Formater une devise et trouver les noms API dans une lentille
nav: Devise et noms API
description: Donnez à une mesure un symbole monétaire par un format personnalisé, appliquez-le à tout le jeu et voyez pourquoi SAQL garde les noms API d'origine.
lang: fr
section: explore-data
number: 5
slug: how-to-format-currency
icon: euro
permalink: "/fr/explore-data/how-to-format-currency/"
video: G3NLtd5A1VM
start: 736.6
end: 889.7
moments:
- at: 736
  label: Ouvrir le format de nombre
- at: 755
  label: Saisir votre symbole
- at: 804
  label: Enregistrer pour tous
- at: 833
  label: Vérifier le résultat
- at: 861
  label: SAQL garde les noms API
questions:
- q: Vous avez renommé un champ, mais votre requête SAQL avec le nouveau nom échoue. Pourquoi ?
  a: Le libellé a changé, pas le nom API. SAQL utilise le nom API, par exemple 'AccountId.Name', quel que soit le libellé.
- q: Un format euro convertit-il les montants en euros ?
  a: Non. Il ne change que l'affichage du nombre. Pour convertir, calculez la valeur dans la recette ou utilisez les champs de devise convertie de Salesforce.
snippets:
- title: Utiliser les noms API, pas les libellés
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'sum_Amount';
---
Un montant sans symbole monétaire laisse le lecteur deviner. Corrigez-le une fois pour le jeu :

1. Ouvrez **Fields** dans la lentille et sélectionnez la mesure, ici Amount.
2. Choisissez un format de nombre. Plusieurs styles monétaires sont prêts à l'emploi.
3. Si le vôtre manque, créez un format personnalisé et collez le symbole voulu, comme €.
4. Enregistrez, et confirmez que le changement s'applique partout.

Actualisez la page et regardez la somme du montant. Si vous n'aviez pas enregistré la lentille, rouvrez le jeu : le format est toujours là, car il appartient au jeu.

Un format n'est qu'un réglage d'affichage. Il met un signe euro devant le nombre sans rien convertir. Si les données sont en dollars, le graphique est maintenant faux.

De nouveaux libellés ne changent pas les noms de champs. En SAQL, le nom du compte reste `AccountId.Name`, même si tous les graphiques disent « Account Name ». Quand une requête ne trouve pas un champ, vérifiez que vous avez utilisé le nom API.
