---
title: 'XMD en la práctica: tablas comparativas y migración'
nav: Formatos y traslado
description: Por qué un formato del XMD puede no llegar a una tabla comparativa, y cómo llevar etiquetas, colores y formatos al pasar un dataset a otra org.
lang: es
section: xmd
number: 2
slug: when-to-use-xmd
icon: file-up
permalink: "/es/xmd/when-to-use-xmd/"
video: JVyC97f0FKE
start: 61.9
end: 121.9
moments:
- at: 61
  label: Un formato que se ignora
- at: 82
  label: Gana la tabla comparativa
- at: 94
  label: Lleva el archivo a la org nueva
- at: 106
  label: Revisa las notas de la versión
questions:
- q: Definiste un formato de porcentaje en el XMD, pero la tabla comparativa muestra otra cosa. ¿Por qué?
  a: La columna de una tabla comparativa tiene su propio formato, y ese es el que se usa. Cámbialo en la tabla comparativa.
- q: Faltan etiquetas y colores después de implementar en producción los recursos de un dataset. ¿Qué haces?
  a: Descarga el XMD del dataset de origen y súbelo al dataset de producción, o defínelo por la API. Revísalo otra vez después de la siguiente ejecución del dataflow.
- q: "¿Por qué la Metadata API puede devolver un archivo XMD vacío?"
  a: Porque el XMD se cambió en la interfaz o por la REST API. Una recuperación devuelve el contenido solo si el archivo se implementó por última vez con la Metadata API.
links:
- title: 'Salesforce Developers: consideraciones para empaquetar el XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
Dos casos en los que el XMD sorprende a la gente.

**Un formato que no hace nada.** Agregas una columna calculada como `POP` a una tabla comparativa y defines un formato para `POP` en el XMD. La tabla no cambia. Una columna de tabla comparativa tiene su propio menú de formato, y esa elección gana. Ponlo ahí. Usa el XMD para formatos que deban aplicar en todo lo demás.

**Un dataset en una org nueva.** Las filas no se implementan. Ejecutas la receta o el dataflow allá, y el dataset puede llegar sin tus etiquetas y colores. Los change sets pueden ayudar, pero revisa el resultado:

1. Descarga el XMD desde la página de edición del dataset viejo.
2. Súbelo en la página de edición del nuevo.
3. Abre un gráfico y mira etiquetas, colores y formatos de número.

Los nombres de los campos deben coincidir en ambos datasets.

No confíes en una recuperación de metadatos como respaldo. Si los ajustes se hicieron en pantalla, el archivo que devuelve puede estar vacío. Guarda una copia.
