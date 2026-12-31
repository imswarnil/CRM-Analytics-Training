---
title: Cambio de un período a otro (period over period)
description: 'Calcula el cambio mes a mes en una tabla comparativa: edita una columna clonada, elige la función Period Over Period y muéstralo como porcentaje.'
lang: es
section: compare-tables
number: 2
slug: how-to-show-change-between-periods
nav: Período a período
icon: percent
permalink: "/es/compare-tables/how-to-show-change-between-periods/"
video: N9PnO2TVC1o
start: 159.4
end: 310.2
moments:
- at: 159
  label: Edita la columna clonada
- at: 171
  label: Las fórmulas simples usan mayúsculas
- at: 185
  label: Funciones para números, fechas y texto
- at: 223
  label: Las funciones de ventana listas para usar
- at: 249
  label: Elige period over period
- at: 262
  label: Qué formato de número gana
questions:
- q: "¿Qué hace una función de ventana en SAQL?"
  a: Calcula a lo largo de las filas de un resultado agrupado, como un total acumulado, una posición o un cambio respecto a la fila anterior. Usa la cláusula over con un rango de filas, una partición y un orden.
- q: "¿Por qué la primera fila de una columna period over period está vacía?"
  a: No hay una fila anterior con la cual comparar, así que el resultado es null. Ocúltala, o reemplázala con coalesce si un cero de verdad es correcto.
- q: Cambias un formato de número en el campo del dataset, pero la tabla comparativa lo ignora. ¿Por qué?
  a: El formato definido en la columna de la tabla comparativa gana sobre el formato del campo del dataset. Cámbialo en la propia columna.
snippets:
- title: Cambio mes a mes en SAQL
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', sum('Amount') as 'A', ((sum('Amount') - sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month'))) / (sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month')))) as 'B';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
    q = limit q 2000;
- title: Fórmulas de columna simples
  lang: text
  code: |
    A/B
    A-B
    (A-B)/B
---
Tienes la suma del monto por mes en la columna A y un clon en la columna B. Ahora convierte el clon en el cambio respecto al mes anterior.

1. Abre el menú de la columna clonada y elige **Edit this Column**.
2. Ponle un nombre.
3. Abre la lista f(x) y elige **Period Over Period**.
4. Escoge la medida, mes sobre mes y cambio porcentual.
5. Elige un formato de porcentaje y aplica.

El mismo panel acepta fórmulas simples con las letras de las columnas, como A/B o A-B. Las letras deben ser mayúsculas. También tiene funciones para números, fechas y texto, y otras listas para usar: total acumulado, posición dentro de un grupo, porcentaje de un grupo y ventana móvil.

El formato que defines aquí gana sobre el guardado en el campo del dataset, así que cámbialo aquí si se ve mal.

El primer mes no muestra ningún valor. Es correcto, porque no hay un mes anterior.
