---
title: 'columnMap: por qué falla un gráfico dinámico'
description: Un gráfico recuerda sus campos en columnMap. Vacíalo en el widget y en la consulta antes del binding de la agrupación o buscará los campos viejos.
lang: es
section: bindings
number: 15
slug: why-a-dynamic-chart-breaks
nav: Vacía el column map
icon: table-2
permalink: "/es/bindings/why-a-dynamic-chart-breaks/"
video: gGfPFYeHgh8
start: 369.2
end: 562.2
moments:
- at: 369
  label: Qué consulta necesita el cambio
- at: 422
  label: Column map en la consulta
- at: 460
  label: Busca el widget que usa la consulta
- at: 496
  label: Column map en el widget
- at: 508
  label: Por qué está en dos lugares
questions:
- q: "¿Qué es columnMap en el JSON del dashboard?"
  a: Le dice a un gráfico qué campo va en cada parte, como las barras, el eje o el trellis. El diseñador lo escribe por ti al crear el gráfico.
- q: "¿Puedes poner un binding en columnMap?"
  a: No, ahí no se admite binding. Quita el mapa, para que el gráfico calcule sus columnas con el nuevo resultado de la consulta.
snippets:
- title: 'En el video: sin mapa'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columnMap": null
      }
    }
- title: 'En la guía de Salesforce: una lista columns vacía'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columns": []
      }
    }
links:
- title: Interacciones de grupo
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
Un gráfico guarda un pequeño mapa de sus campos: este en el eje, aquel como barra. Se llama `columnMap`. Si un binding cambia la agrupación, el mapa todavía nombra el campo viejo y el gráfico no funciona.

No puedes hacer binding al mapa, así que lo vacías, solo en el gráfico que va a cambiar:

1. Abre el JSON y busca tu consulta en steps.
2. Baja hasta su `columnMap`, contráelo, borra el contenido y escribe `null`.
3. Busca el ID de la consulta para hallar el widget que la usa.
4. Haz lo mismo ahí.

El widget es el lugar que cuenta. La consulta tiene una copia porque el diseñador la usa cuando alguien arrastra otra vez la consulta a la página. Vacía ambos y el problema no puede volver.

La guía de Salesforce muestra otra forma para el widget: reemplazar `columnMap` por una lista `columns` vacía. En ambos casos el gráfico vuelve a asignar los campos solo.
