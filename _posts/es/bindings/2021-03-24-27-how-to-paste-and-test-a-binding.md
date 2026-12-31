---
title: Pega un binding en una consulta y pruébalo
description: Copia el binding terminado en los grupos del gráfico, agrega las comillas dobles, vacía el column map en consulta y widget y prueba el toggle.
lang: es
section: bindings
number: 27
slug: how-to-paste-and-test-a-binding
nav: Pega y prueba
icon: clipboard-check
permalink: "/es/bindings/how-to-paste-and-test-a-binding/"
video: "-PB3oVmmQy8"
start: 999.6
end: 1187.9
moments:
- at: 999
  label: Copia el binding
- at: 1013
  label: Reemplaza el grupo y agrega comillas
- at: 1036
  label: Column map en la consulta
- at: 1072
  label: Column map en el widget
- at: 1119
  label: Por qué en ambos lugares
- at: 1171
  label: Prueba el toggle
questions:
- q: Pegas un binding y el editor reporta JSON inválido. ¿Qué olvidaste?
  a: Normalmente las comillas dobles alrededor. El binding completo debe ser un valor de texto en el JSON.
- q: "¿Cuándo importa el column map de la consulta y no el del widget?"
  a: Cuando alguien borra el gráfico y arrastra otra vez la consulta a la página. El widget nuevo copia el mapa de la consulta.
snippets:
- title: Antes y después
  lang: json
  code: |
    "groups": ["Name"]

    "groups": "{{column(Static_1.selection, [\"group_by\"]).asObject()}}"
links:
- title: Interacciones de grupo
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
El editor escribe el binding, pero todavía tienes que ponerlo en su lugar.

1. Copia el binding.
2. En la consulta, busca `groups` y borra todo el valor, corchetes incluidos. El binding ya devuelve una lista.
3. Escribe un par de comillas dobles y pega el binding entre ellas. El editor no las agrega por ti.
4. Baja hasta `columnMap` en la consulta y reemplaza su contenido por `null`.
5. Abre la parte del widget y haz lo mismo.
6. Guarda, abre la vista previa y haz clic en ambas opciones.

Por ahora solo cambia la agrupación, y la medida sigue siendo la suma del monto. Eso es lo que quieres en este punto: un cambio, una prueba.

Si el gráfico muestra un error, mira primero el column map del widget. Es fácil vaciar el de la consulta y olvidar el otro. El mapa viejo todavía nombra un campo que ya no está en el resultado.
