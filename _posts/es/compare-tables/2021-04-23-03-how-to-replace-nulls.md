---
title: Reemplaza nulos y grafica una tabla comparativa
description: Envuelve una fórmula de tabla comparativa en coalesce para mostrar 0 en vez de un guion y convierte la tabla en un gráfico combinado con dos ejes.
lang: es
section: compare-tables
number: 3
slug: how-to-replace-nulls
nav: Nulos y gráfico
icon: chart-column-big
permalink: "/es/compare-tables/how-to-replace-nulls/"
video: N9PnO2TVC1o
start: 311.1
end: 497.9
moments:
- at: 311
  label: Mira la fórmula detrás de la columna
- at: 337
  label: Reemplaza el guion con un cero
- at: 387
  label: Convierte la tabla en gráfico combinado
- at: 423
  label: Colócalo en el dashboard
- at: 452
  label: Colores, leyenda y dos ejes
questions:
- q: "¿Qué hace coalesce en SAQL?"
  a: Devuelve el primer valor de su lista que no sea null. Por ejemplo, coalesce(sum(Amount), 0) da 0 cuando un grupo no tiene monto.
- q: "¿Cuándo está mal reemplazar null con cero?"
  a: Cuando null significa desconocido o imposible. Un primer mes con 0% de cambio parece que nada cambió, pero en realidad no había con qué compararlo.
snippets:
- title: Fórmula de tabla comparativa con un cero para null
  lang: text
  code: 'coalesce((A - B) / B, 0)

    '
---
Cuando eliges una función lista, la tabla comparativa escribe una fórmula por ti. Abre la columna otra vez y podrás leerla y cambiarla.

El primer mes muestra un guion, que significa null. Para mostrar un cero, pon toda la fórmula dentro de `coalesce( ... , 0)`. Devuelve el primer valor que no sea null. Puedes agregar `round` de la misma forma. Revisa los paréntesis si la fórmula da error.

No estás obligado a usar una tabla. Vuelve a los gráficos y elige un **combo chart**, con el monto como columnas y el cambio como línea.

1. Presiona **Done** para guardar la consulta.
2. Arrastra la consulta al lienzo. Se convierte sola en un gráfico combinado.
3. Define el fondo, mueve la leyenda arriba y oculta su encabezado.
4. En la configuración del gráfico, prueba la opción **dual axis**.

Aquí importan los dos ejes. Un monto en millones y un porcentaje pequeño no pueden compartir una escala, porque la línea quedaría plana abajo.
