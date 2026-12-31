---
title: Binding del valor y la etiqueta de una línea
description: Usa un binding de result para el valor de una línea de referencia y uno de selection con texto predeterminado para su etiqueta, y redondea el número.
lang: es
section: bindings
number: 18
slug: how-to-make-a-dynamic-reference-line
nav: Valor y etiqueta
icon: ruler
permalink: "/es/bindings/how-to-make-a-dynamic-reference-line/"
video: gGfPFYeHgh8
start: 1489
end: 1851
moments:
- at: 1489
  label: Binding del valor
- at: 1562
  label: Revisa el ID y el nombre del campo
- at: 1611
  label: Etiqueta desde la industria seleccionada
- at: 1675
  label: Texto cuando no hay selección
- at: 1727
  label: Dos bindings en una etiqueta
- at: 1802
  label: Redondea el número
questions:
- q: "¿Puede una propiedad de texto contener dos bindings?"
  a: Sí. Escribe texto normal y pon cada binding en sus propias llaves dobles. El texto final los une.
- q: "¿Dónde redondeas un número que un binding muestra en un texto?"
  a: En la consulta de origen, por ejemplo con round en SAQL. El binding pasa el valor tal cual.
snippets:
- title: Una línea de referencia que sigue al dashboard
  lang: json
  code: |
    "referenceLines": [
      {
        "color": "#9271E8",
        "value": "{{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}",
        "label": "{{coalesce(cell(Amount_by_Industry_1.selection, 0, \"AccountId.Industry\"), \"All industries\").asString()}} average: {{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}"
      }
    ]
- title: Redondea en la consulta oculta
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate round(avg('Amount'), 0) as 'avg_Amount';
links:
- title: Define la línea de referencia y la etiqueta
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
La línea tiene un valor y una etiqueta, y ambos se pueden enlazar con binding.

**Valor.** Toma `avg_Amount` de la consulta oculta con `.result`. Ahora la línea se mueve cuando alguien selecciona un estado.

**Etiqueta.** Toma la industria del gráfico en el que se hace clic, con `.selection`. Si no hay nada seleccionado, `coalesce` escribe "All industries".

**Ambos juntos.** La etiqueta es texto simple, así que puede tener dos bindings con una palabra entre ellos: la industria, "average" y el monto.

Si el número tiene muchos decimales, redondéalo en la consulta oculta. Ningún otro widget la usa, así que el cambio es seguro.

Aquí dos nombres causan casi todos los errores. El ID de la consulta suele terminar en `_1`, que no escribiste. Y la medida es `avg_Amount`, no la etiqueta que ves en el gráfico.

Si la etiqueta falta después del cambio, quizá el gráfico no tiene espacio. Agranda el widget antes de buscar un error.
