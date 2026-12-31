---
title: 'Binding de result: filtra del detalle hacia arriba'
description: La familia de producto solo existe en el dataset de productos. Una consulta oculta y un binding de result devuelven sus oportunidades a los gráficos.
lang: es
section: bindings
number: 20
slug: what-is-a-result-binding
nav: Binding de result
icon: waypoints
permalink: "/es/bindings/what-is-a-result-binding/"
video: _PUHjhqmH9I
start: 0.5
end: 189.8
moments:
- at: 0
  label: Cuando las conexiones no bastan
- at: 57
  label: La familia de producto solo está en productos
- at: 97
  label: La consulta oculta como puente
- at: 140
  label: El límite de 10,000 filas
questions:
- q: "¿Por qué Connect Data Sources no puede pasar un clic de familia de producto a un gráfico de oportunidades?"
  a: El dataset de oportunidades no tiene campo de familia de producto, así que no hay nada que conectar. Necesitas un campo que ambos tengan, como el ID de oportunidad.
- q: "¿Cuáles son los riesgos de un binding de result?"
  a: Pasa solo las filas que devuelve su consulta, así que un límite de filas puede cortar la lista sin aviso. Una lista muy larga además puede hacer fallar el filtro o volver lento el dashboard.
snippets:
- title: La consulta oculta sobre el dataset de productos
  lang: json
  code: |
    "Result_Step_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["count", "*"]],
        "groups": ["Opportunity.Name"],
        "limit": 10000
      }
    }
links:
- title: Haz binding de consultas de distintos datasets
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-different-datasets.html
---
Tienes oportunidades en un dataset y productos en otro. Conectarlos por nombre de oportunidad o industria funciona, porque ambos tienen esos campos. La familia de producto es distinta. Existe solo del lado de productos.

Un binding de result construye un puente en dos partes:

1. Una consulta oculta sobre el dataset de productos, agrupada por oportunidad. Cuando alguien hace clic en "Accessories", el faceting deja solo las oportunidades con accesorios.
2. Un filtro en cada gráfico de oportunidades que toma esta lista de oportunidades del result.

El punto débil es el tamaño de la lista. Más de 10,000 valores no funcionará. El límite de la consulta oculta también importa: una consulta hecha en el diseñador suele parar en 2,000 filas, así que sube su límite si la lista puede ser más larga.

Antes de construirlo, pregunta qué quiere el usuario. Si la pregunta es en realidad sobre productos, un enlace a un dashboard de productos suele ser mejor respuesta.
