---
title: Agrega una fórmula numérica y oculta columnas
nav: Fórmula numérica
description: Resta un monto de otro con una fórmula propia, define precisión y escala y usa la pestaña Columns para ocultar campos que el dataset no necesita.
lang: es
section: recipes
number: 5
slug: how-to-add-a-number-formula
icon: calculator
permalink: "/es/recipes/how-to-add-a-number-formula/"
video: RwAjt3m4uBU
start: 935.3
end: 1117.7
moments:
- at: 935
  label: Los dos montos a comparar
- at: 953
  label: Escribe la fórmula propia
- at: 989
  label: Elige la precisión
- at: 1030
  label: Escala y valor predeterminado
- at: 1068
  label: Oculta y muestra campos en Columns
questions:
- q: Amount menos InvoiceAmount sale vacío en algunas filas. ¿Cuál es la razón?
  a: Uno de los dos campos es null, por ejemplo porque el lookup no encontró coincidencia. Un cálculo con null devuelve null, así que primero reemplaza los nulos si cero es lo correcto.
- q: "¿Cómo averiguas de dónde viene un campo en una receta?"
  a: Abre la pestaña Columns del nodo. Lista cada campo con su origen, lo que ayuda cuando dos entradas tienen nombres parecidos.
links:
- title: 'Salesforce Blogger: buenas prácticas de la plataforma de datos'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
El lookup puso dos montos en cada fila: el de Salesforce y el del archivo de facturas. Ahora quieres la diferencia.

1. Selecciona la columna de monto y abre **Custom Formula**.
2. Empieza a escribir un nombre de campo y elígelo en las sugerencias. Resta el monto externo.
3. Define el tipo de salida como número.
4. Define la **precision**, la cantidad total de dígitos, y la **scale**, los dígitos después del punto decimal.
5. Ponle nombre al campo y haz clic en Apply.

Elige una precisión realista. En cientos de millones de filas, más dígitos de los necesarios cuestan espacio. Muy pocos es peor, porque un número grande ya no cabe. Piensa en el valor más grande que podrías tener y deja un poco de margen.

La pestaña **Columns** lista todos los campos y de dónde vinieron. Oculta los que ningún dashboard usará. Salen del dataset final, pero puedes mostrarlos otra vez cuando quieras.
