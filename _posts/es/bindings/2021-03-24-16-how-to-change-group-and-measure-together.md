---
title: Cambia grupo y medida con un solo toggle
description: Escribe el binding de los grupos de un gráfico y agrega un segundo valor a la consulta propia para que un clic cambie también la medida a suma.
lang: es
section: bindings
number: 16
slug: how-to-change-group-and-measure-together
nav: Grupo y medida
icon: chart-column
permalink: "/es/bindings/how-to-change-group-and-measure-together/"
video: gGfPFYeHgh8
start: 562.8
end: 846.2
moments:
- at: 562
  label: Escribe el binding de grupo
- at: 634
  label: Cierra los corchetes y prueba
- at: 672
  label: Más de un valor por opción
- at: 698
  label: Una medida como valor
- at: 754
  label: Haz binding a la medida
questions:
- q: "¿Cómo puede un toggle cambiar la agrupación y la medida a la vez?"
  a: Da a cada opción de la consulta propia dos valores, uno con el campo y otro con la medida. Haz binding de groups al primero y de measures al segundo.
- q: "¿Cómo escribes un conteo de filas en una medida compacta?"
  a: Como el par count y asterisco. Una suma es el par sum y el nombre de API del campo.
snippets:
- title: Cada opción lleva un campo y una medida
  lang: json
  code: |
    "values": [
      { "display": "Type", "value": "AccountId.Type", "measure": ["count", "*"] },
      { "display": "Industry", "value": "AccountId.Industry", "measure": ["sum", "Amount"] }
    ]
- title: La consulta del gráfico con ambos bindings
  lang: json
  code: |
    "query": {
      "measures": [
        "{{cell(Group_By_1.selection, 0, \"measure\").asObject()}}"
      ],
      "groups": "{{column(Group_By_1.selection, [\"value\"]).asObject()}}"
    }
links:
- title: Interacciones de medida
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
El toggle está listo y el column map vacío. Ahora conéctalos.

**La agrupación.** En la consulta del gráfico, reemplaza el contenido de `groups` por un binding que tome la columna value de la consulta propia. `column` con `asObject` devuelve una lista, así que reemplaza también los corchetes.

**La medida.** Una opción puede llevar más de un valor. Agrega una segunda clave a cada opción en el JSON, por ejemplo `measure`, y guarda en ella el par de función y campo. Luego haz binding de `measures` a esa clave. Ahora "Type" muestra un conteo de filas e "Industry" la suma del monto.

Prueba después del primer binding, antes de escribir el segundo. Si agregas ambos a la vez y el gráfico falla, no sabrás cuál está mal.

Dentro del JSON, cada comilla doble de un binding necesita una barra invertida delante. Es el error que más cometerás. Copia un binding que funcione y cambia los nombres.
