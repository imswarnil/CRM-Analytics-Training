---
title: Filtrer une requête SOQL avec un binding
description: Passez les valeurs sélectionnées à une requête SOQL en direct. La fonction join construit la liste entre guillemets qu'attend la clause WHERE.
lang: fr
section: bindings
number: 10
slug: how-to-filter-a-soql-query
nav: Filtrer une requête SOQL
icon: plug-zap
permalink: "/fr/bindings/how-to-filter-a-soql-query/"
video: cTMxqvR6Txc
start: 842.6
end: 1028.3
moments:
- at: 842
  label: Reconnaître la step SOQL
- at: 885
  label: Une clause WHERE avec un binding
- at: 912
  label: Ce que renvoie column
- at: 928
  label: join ajoute guillemets et virgules
- at: 966
  label: Direct et jeu peuvent différer
questions:
- q: Pourquoi column avec asObject ne marche-t-il pas dans une requête SOQL ?
  a: La requête SOQL est du texte et veut des valeurs entre apostrophes séparées par des virgules. La fonction join construit ce texte à partir de la liste.
- q: Une requête directe montre moins d'étapes que le graphique voisin sur le jeu. Est-ce un bug ?
  a: Pas forcément. La requête directe lit les enregistrements en direct, et le jeu date de sa dernière exécution. Une étape a pu changer depuis.
snippets:
- title: Une requête SOQL qui suit la sélection
  lang: json
  code: |
    "Live_Stages_1": {
      "type": "soql",
      "query": "SELECT StageName, SUM(Amount) total FROM Opportunity WHERE StageName IN ('{{join(column(Table_1.selection, [\"StageName\"]), \"','\").asString()}}') GROUP BY StageName",
      "strings": [],
      "numbers": ["total"],
      "groups": ["StageName"],
      "selectMode": "single"
    }
- title: Ce que fait join
  lang: js
  code: |
    join(["Prospecting", "Closed Won"], "','")
    // Prospecting','Closed Won
links:
- title: Fonctions de manipulation de données
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Une requête directe va droit dans Salesforce : son texte doit être du SOQL correct. Une liste issue d'un binding ne l'est pas. Les valeurs ont besoin d'apostrophes et de virgules.

`join` fait ce travail. Il prend une liste et met un séparateur entre les éléments. Avec `','` comme séparateur, trois étapes deviennent un texte avec des guillemets entre elles. Vous saisissez vous-même la première et la dernière apostrophe, autour du binding.

1. `column` réunit les noms d'étapes sélectionnés.
2. `join` met le séparateur entre eux.
3. `asString` écrit le résultat dans la requête.

Si rien n'est sélectionné, la requête n'a pas de valeur utile. Rendez la sélection de la source obligatoire, ou ajoutez un défaut.

Dans l'exemple, trois étapes sont sélectionnées et deux seulement reviennent. Le jeu était plus ancien que les enregistrements en direct. Dites à vos utilisateurs quels graphiques sont en direct, sinon ils signaleront une erreur.

Il existe aussi une fonction plus récente, `asSQLWhere`, qui peut écrire une condition complète pour SOQL.
