---
title: Filtre uma consulta SOQL com um binding
description: Passe os valores selecionados em um dashboard para uma consulta SOQL ao vivo. A função join monta a lista com aspas que a cláusula WHERE precisa.
lang: pt
section: bindings
number: 10
slug: how-to-filter-a-soql-query
nav: Filtrar consulta SOQL
icon: plug-zap
permalink: "/pt/bindings/how-to-filter-a-soql-query/"
video: cTMxqvR6Txc
start: 842.6
end: 1028.3
moments:
- at: 842
  label: Reconheça o step SOQL
- at: 885
  label: Uma cláusula WHERE com um binding
- at: 912
  label: O que a função column devolve
- at: 928
  label: join adiciona aspas e vírgulas
- at: 966
  label: Dados ao vivo e dataset podem diferir
questions:
- q: Por que column com asObject não funciona dentro de uma consulta SOQL?
  a: A consulta SOQL é texto e precisa de valores entre aspas simples com vírgulas entre eles. A função join monta esse texto a partir da lista.
- q: Uma consulta direta mostra menos estágios que o gráfico de dataset ao lado. É um bug?
  a: Nem sempre. A consulta direta lê registros ao vivo, e o dataset é tão antigo quanto a última execução. Um estágio pode ter mudado desde então.
snippets:
- title: Uma consulta SOQL que segue a seleção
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
- title: O que o join faz
  lang: js
  code: |
    join(["Prospecting", "Closed Won"], "','")
    // Prospecting','Closed Won
links:
- title: Funções de manipulação de dados
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Uma consulta direta vai direto ao Salesforce, então o texto precisa ser SOQL correto. Uma lista de um binding não é. Os valores precisam de aspas simples e vírgulas.

O `join` faz esse trabalho. Ele pega uma lista e coloca um separador (token) entre os itens. Com `','` como token, três estágios viram um texto com aspas entre eles. A primeira e a última aspa você mesmo digita, em volta do binding.

1. `column` junta os nomes dos estágios selecionados.
2. `join` coloca o token entre eles.
3. `asString` escreve o resultado na consulta.

Se nada está selecionado, a consulta não tem valor útil. Torne a origem uma seleção obrigatória ou adicione um padrão.

No exemplo, três estágios são selecionados e só dois voltam. O dataset era mais antigo que os registros ao vivo. Diga aos usuários quais gráficos são ao vivo, ou eles vão relatar um erro.

Há também uma função mais nova, `asSQLWhere`, que escreve uma condição completa para SOQL.
