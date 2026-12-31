---
title: 'Sintaxis de binding: cómo leerla'
description: 'Lee un binding de CRM Analytics de adentro hacia afuera: consulta de origen, selection o result, fila, columna, valor predeterminado y formato de salida.'
lang: es
section: bindings
number: 4
slug: how-to-read-the-syntax
nav: Lee un binding
icon: scan-eye
permalink: "/es/bindings/how-to-read-the-syntax/"
video: vVw8j_tw7KQ
start: 989.7
end: 1258.2
moments:
- at: 989
  label: Sigue el valor y su formato
- at: 1039
  label: Dos llaves marcan un binding
- at: 1059
  label: cell, column o row
- at: 1128
  label: selection o result
- at: 1194
  label: Un predeterminado si no hay selección
- at: 1218
  label: O haz obligatoria la selección
questions:
- q: "¿Cuál es la diferencia entre un binding de selection y uno de result?"
  a: El de selection usa lo que el usuario hizo clic en una consulta. El de result usa las filas que devolvió la consulta, así que no necesita clic.
- q: ¿Qué significa el 0 en cell(Stage_1.selection, 0, "StageName")?
  a: Es el índice de fila, y se cuenta desde cero. Toma la primera fila seleccionada.
- q: "¿Cómo evitas que un binding falle cuando no hay nada seleccionado?"
  a: Dale un predeterminado con coalesce, o pon la consulta de origen en selección única (obligatoria) para que siempre haya un valor.
snippets:
- title: Un valor, con predeterminado
  lang: js
  code: '{{coalesce(cell(Stage_1.selection, 0, "StageName"), "All stages").asString()}}

    '
- title: El mismo lugar, selection o result
  lang: text
  code: |
    Stage_1.selection   what the user clicked
    Stage_1.result      every row the query returned
links:
- title: Sintaxis de interacciones
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-syntax-wave-designer.html
---
Un binding va entre dos pares de llaves. Parece difícil hasta que lo lees de adentro hacia afuera.

1. **¿Qué consulta?** El primer nombre es el ID de la consulta de origen, no su etiqueta.
2. **¿selection o result?** Con `.selection` espera un clic. Con `.result` toma lo que devuelve la consulta, aunque no esté en ningún widget.
3. **¿Cuánto?** `cell` da un valor, `column` los valores de un campo y `row` filas enteras.
4. **¿Cuál?** El número es la fila, contada desde cero. Luego viene el nombre del campo.
5. **¿Y si está vacío?** `coalesce` da un valor para usar en su lugar.
6. **¿En qué forma?** La última parte, como `asString()`, da forma a la salida para el lugar donde cae.

La mayoría de los errores están en los puntos 1 y 6: una etiqueta usada como ID, o la forma equivocada.

Para evitar valores vacíos sin código extra, haz que la consulta de origen sea de selección única obligatoria.
