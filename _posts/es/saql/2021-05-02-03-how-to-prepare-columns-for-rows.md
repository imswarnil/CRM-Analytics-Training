---
title: 'Convierte columnas en filas: prepara la consulta'
description: El año pasado y este están en dos columnas, así que no puedes agrupar por año. Créalos en una tabla comparativa para tener SAQL limpio.
lang: es
section: saql
number: 3
slug: how-to-prepare-columns-for-rows
nav: Dos años, dos columnas
icon: columns-2
permalink: "/es/saql/how-to-prepare-columns-for-rows/"
video: jBpda8PQX58
start: 337.1
end: 671.4
moments:
- at: 337
  label: Dos medidas, sin campo de año
- at: 404
  label: La forma que queremos
- at: 431
  label: Un ejemplo en una hoja de cálculo
- at: 537
  label: Empieza la consulta en una tabla comparativa
- at: 591
  label: Filtros y una columna clonada
- at: 639
  label: Nombra las columnas
questions:
- q: "¿Por qué convertirías columnas en filas en una consulta?"
  a: Cuando cada período es su propia columna, no hay un campo para el período. No puedes agrupar, colorear ni filtrar por él hasta que los períodos sean valores de una columna.
- q: "¿Por qué dar nombres claros a las columnas antes de abrir SAQL?"
  a: Los nombres se vuelven los alias de la consulta. Last_Year es mucho más fácil de seguir que A o B cuando editas el texto.
snippets:
- title: Las dos formas
  lang: text
  code: |
    now:   Type       2018   2019
           Customer   5000   10000

    goal:  Type       Year   Amount
           Customer   2018   5000
           Customer   2019   10000
---
Una tabla comparativa puede mostrar el año pasado y este uno junto al otro. Pero son dos medidas separadas, y nada en la tabla dice "año". No puedes poner el año en un eje.

El objetivo es otra forma: una columna para el año, otra para el monto y una fila por cada año. En las hojas de cálculo esto se llama transponer o despivotar (unpivot).

Primero deja que la tabla comparativa escriba la base:

1. Crea una consulta con la suma del monto y sin agrupación.
2. Cambia a una tabla comparativa.
3. Agrega filtros de columna: tipo de cuenta, tipo de oportunidad y fecha de cierre en el año anterior.
4. Clona la columna y cambia solo el filtro de fecha al año actual.
5. Renombra las columnas a año pasado y año actual.

Renombra antes de abrir SAQL. Los nombres pasan a la consulta, y los necesitarás en los siguientes pasos. Con letras como A y B es fácil usar la equivocada.
