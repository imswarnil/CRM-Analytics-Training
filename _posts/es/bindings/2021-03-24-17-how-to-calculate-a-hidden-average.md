---
title: 'Línea de referencia dinámica: consulta oculta de meta'
description: Reemplaza una meta fija de 5 millones por un promedio en vivo. Crea una consulta sin widget, anota su ID y campo y busca la meta en el JSON.
lang: es
section: bindings
number: 17
slug: how-to-calculate-a-hidden-average
nav: Consulta oculta
icon: target
permalink: "/es/bindings/how-to-calculate-a-hidden-average/"
video: gGfPFYeHgh8
start: 1132
end: 1402
moments:
- at: 1132
  label: Una meta que sigue la selección
- at: 1181
  label: Qué dashboard usar
- at: 1232
  label: Crea la consulta de promedio
- at: 1271
  label: Revisa el nombre de la medida
- at: 1300
  label: Por qué es un binding de result
- at: 1312
  label: Busca la línea de referencia en el JSON
questions:
- q: Una consulta no está en ningún widget. ¿Pueden usarla otros widgets?
  a: Sí. Corre con el dashboard, y un binding de result puede usar sus filas.
- q: "¿Cómo encuentras el nombre exacto de una medida para un binding?"
  a: Abre la vista SAQL de la consulta y mira el alias después de as. El promedio de Amount suele ser avg_Amount.
snippets:
- title: La consulta detrás de la meta
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate avg('Amount') as 'avg_Amount';
    q = limit q 2000;
links:
- title: Define la línea de referencia y la etiqueta
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
Una línea de referencia con valor fijo dice lo mismo para todas las industrias. Una mejor muestra el promedio de lo seleccionado ahora.

Necesitas una consulta que lo calcule:

1. Crea una consulta sobre el mismo dataset del gráfico. El faceting la mantiene al día con las selecciones.
2. Elige el promedio del monto, sin agrupación. Devuelve una fila.
3. Abre su vista SAQL y anota el nombre de la medida, como `avg_Amount`.
4. Deja la consulta fuera de la página.

Nadie puede hacer clic en una consulta que no está en la página, así que el binding tiene que usar `.result`.

Luego busca en el JSON el texto de tu línea de referencia. Si la agregaste en el widget del gráfico, aparece una vez, bajo el widget. Si la agregaste al crear la consulta, aparece también en la consulta. La del widget es la que ven los usuarios.

Hoy también puedes crear una línea de referencia dinámica sin código.
