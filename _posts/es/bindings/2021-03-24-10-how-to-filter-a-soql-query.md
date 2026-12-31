---
title: Filtra una consulta SOQL con un binding
description: Pasa los valores seleccionados en un dashboard a una consulta SOQL en vivo. La función join arma la lista entre comillas que pide la cláusula WHERE.
lang: es
section: bindings
number: 10
slug: how-to-filter-a-soql-query
nav: Filtra SOQL
icon: plug-zap
permalink: "/es/bindings/how-to-filter-a-soql-query/"
video: cTMxqvR6Txc
start: 842.6
end: 1028.3
moments:
- at: 842
  label: Reconoce el step SOQL
- at: 885
  label: Una cláusula WHERE con binding
- at: 912
  label: Qué devuelve la función column
- at: 928
  label: join agrega comillas y comas
- at: 966
  label: Los datos en vivo y el dataset difieren
questions:
- q: "¿Por qué column con asObject no sirve dentro de una consulta SOQL?"
  a: La consulta SOQL es texto y necesita valores entre comillas simples separados por comas. La función join arma ese texto a partir de la lista.
- q: Una consulta directa muestra menos etapas que el gráfico del dataset al lado. ¿Es un fallo?
  a: No siempre. La consulta directa lee registros en vivo, y el dataset es tan viejo como su última ejecución. Una etapa pudo cambiar desde entonces.
snippets:
- title: Una consulta SOQL que sigue la selección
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
- title: Qué hace join
  lang: js
  code: |
    join(["Prospecting", "Closed Won"], "','")
    // Prospecting','Closed Won
links:
- title: Funciones de manipulación de datos
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Una consulta directa va directo a Salesforce, así que su texto debe ser SOQL correcto. Una lista de un binding no lo es. Los valores necesitan comillas simples y comas.

`join` hace ese trabajo. Toma una lista y pone un token entre los elementos. Con `','` como token, tres etapas se vuelven un texto con comillas entre ellas. Tú escribes la primera y la última comilla, alrededor del binding.

1. `column` recoge los nombres de etapa seleccionados.
2. `join` pone el token entre ellos.
3. `asString` escribe el resultado en la consulta.

Si no hay nada seleccionado, la consulta no tiene un valor útil. Haz obligatoria la selección en el origen o agrega un predeterminado.

En el ejemplo, hay tres etapas seleccionadas y solo vuelven dos. El dataset era más viejo que los registros en vivo. Diles a tus usuarios qué gráficos son en vivo, o reportarán un error.

También hay una función más nueva, `asSQLWhere`, que puede escribir una condición completa para SOQL.
