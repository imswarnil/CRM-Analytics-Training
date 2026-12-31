---
title: Crea un binding en el editor avanzado
description: 'Deja que el editor avanzado escriba el binding: elige la consulta de origen, los datos y el formato, y revisa el resultado antes de copiarlo.'
lang: es
section: bindings
number: 26
slug: how-to-use-the-interaction-editor
nav: Editor de bindings
icon: sliders-horizontal
permalink: "/es/bindings/how-to-use-the-interaction-editor/"
video: "-PB3oVmmQy8"
start: 668.0
end: 999.8
moments:
- at: 668
  label: Abre el editor avanzado
- at: 738
  label: Lo que queremos reemplazar
- at: 766
  label: Elige la consulta de origen
- at: 822
  label: Escoge los datos
- at: 865
  label: column encaja en una agrupación
- at: 959
  label: selection y asObject
questions:
- q: "¿Qué agrega el editor avanzado frente al JSON del dashboard?"
  a: Muestra solo el widget seleccionado y su consulta. Además arma el binding con tus elecciones y muestra el valor que devuelve, así ves un error antes de guardar.
- q: "¿Por qué conviene mirar el result antes de cambiar a selection?"
  a: El result muestra todos los valores que puede dar el origen, así revisas la columna y la forma. Luego lo cambias a selection para el binding real.
snippets:
- title: El binding que el editor escribe para groups
  lang: js
  code: '{{column(Static_1.selection, ["group_by"]).asObject()}}

    '
links:
- title: Funciones de serialización de datos
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-serialization.html
---
Ya no tienes que buscar en todo el archivo del dashboard. Selecciona el gráfico y abre **Advanced Editor**. Muestra dos partes pequeñas, el widget y su consulta, y puede armar el binding por ti.

1. Elige **Create Interaction**.
2. Escoge la consulta de origen. La vista previa muestra sus filas, así compruebas que sea la correcta.
3. Elige el tipo de datos: cell, column o row. Para una agrupación, toma column, porque la propiedad es una lista.
4. Elige el campo, aquí `group_by`.
5. Pon el origen en selection, ya que el usuario hará clic.
6. Pon el formato en object.

En cada paso ves el binding y el valor que devuelve. Empieza con result para ver qué ofrece la consulta, y cambia a selection al final.

La vista previa está para ayudar, no para decidir. En el video no muestra las comillas dobles de un texto, así que compara la sintaxis con la propiedad que reemplazas.
