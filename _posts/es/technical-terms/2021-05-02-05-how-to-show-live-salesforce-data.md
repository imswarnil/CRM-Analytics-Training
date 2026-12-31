---
title: Muestra datos en vivo de Salesforce con un step SOQL
nav: En vivo con SOQL
description: Un step SOQL lee Salesforce directamente, así un dashboard muestra los casos de hoy antes del siguiente trabajo de datos. Úsalo para uno o dos números.
lang: es
section: technical-terms
number: 5
slug: how-to-show-live-salesforce-data
icon: zap
permalink: "/es/technical-terms/how-to-show-live-salesforce-data/"
video: gIba679YfL0
start: 437.6
end: 506.2
moments:
- at: 437
  label: Por qué los números del dataset pueden ser viejos
- at: 456
  label: Consulta Salesforce directamente
- at: 480
  label: Cuida el rendimiento
questions:
- q: Un dashboard debe mostrar los casos creados en la última hora. El dataset se actualiza de noche. ¿Qué sugieres?
  a: Agrega un step SOQL para ese único número, para que lea Salesforce directamente. Deja el resto en el dataset, porque muchos steps SOQL hacen lento el dashboard.
- q: "¿Cómo se comporta un step SOQL con el faceting?"
  a: No lo admite. Si un clic en otro lugar debe filtrar el resultado, tienes que pasar la selección con un binding.
snippets:
- title: Cuenta los casos abiertos hoy
  lang: json
  code: |
    "CasesToday": {
      "type": "soql",
      "query": "SELECT count(Id) total FROM Case WHERE CreatedDate = TODAY",
      "strings": [],
      "numbers": ["total"],
      "groups": [],
      "selectMode": "none"
    }
links:
- title: 'Salesforce Developers: tipo de step soql'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-soql.html
---
Un dataset es una copia. Si el último trabajo corrió a medianoche, un caso abierto esta mañana no está en él. Para la mayoría de los gráficos está bien. Para un número como "casos abiertos hoy en esta cuenta" no.

Un **step SOQL** lo resuelve. Salta el dataset y le pregunta a Salesforce directamente cada vez que se carga el dashboard. La consulta se escribe en SOQL, el mismo lenguaje que usan los desarrolladores de Salesforce, y va en el JSON del dashboard.

Ten presentes tres cosas antes de usarlo:

- Cada campo de la consulta también debe declararse como cadena, número o grupo.
- Quien lo ve necesita acceso al objeto y sus campos, y recibe solo los registros que Salesforce le permite ver.
- No hace faceting con los otros gráficos.

Además carga trabajo sobre el sistema en vivo y es más lento que una consulta a un dataset. Uno o dos por dashboard están bien. Si la mayoría de tus gráficos necesita datos en vivo, probablemente un informe de Salesforce sea mejor herramienta.
