---
title: 'SAQL union: convierte dos columnas en filas'
description: Crea un flujo por cada año con los mismos nombres de campo y júntalos con union. El resultado tiene una columna de año que sirve en cualquier gráfico.
lang: es
section: saql
number: 5
slug: how-to-turn-columns-into-rows-with-union
nav: Une filas con union
icon: rows-3
permalink: "/es/saql/how-to-turn-columns-into-rows-with-union/"
video: jBpda8PQX58
start: 775.1
end: 1098.3
moments:
- at: 775
  label: Cómo se arma la consulta
- at: 804
  label: Flujos y el límite
- at: 846
  label: 'Primer flujo: año pasado'
- at: 915
  label: Ejecuta después de cada cambio
- at: 952
  label: 'Segundo flujo: este año'
- at: 993
  label: Júntalos con union
- at: 1053
  label: Vuelve a un gráfico
questions:
- q: "¿Qué hace union en SAQL?"
  a: Pone las filas de dos o más flujos una debajo de otra. Los flujos deben tener los mismos nombres de campo y la misma estructura.
- q: "¿Qué flujo muestra una consulta SAQL?"
  a: El último. Los de arriba son solo pasos intermedios, lo que ayuda cuando pruebas una consulta parte por parte.
- q: "¿Cuál es la diferencia entre union y cogroup?"
  a: Union agrega filas una debajo de otra. Cogroup relaciona grupos de dos flujos por un campo común y pone sus valores lado a lado.
snippets:
- title: Dos flujos, un resultado
  lang: saql
  code: |
    q = load "opportunities";
    a = filter q by 'CloseDate_Year' == "2018";
    b = filter q by 'CloseDate_Year' == "2019";
    result = group a by all, b by all;
    result = foreach result generate sum(a.'Amount') as 'last_year', sum(b.'Amount') as 'this_year';
    f1 = foreach result generate "2018" as 'my_year', 'last_year' as 'my_amount';
    f2 = foreach result generate "2019" as 'my_year', 'this_year' as 'my_amount';
    final = union f1, f2;
    final = limit final 2000;
links:
- title: 'Guía de SAQL: union'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-union.html
---
La consulta ya devuelve una fila con el año pasado y este. Ahora crea un flujo pequeño para cada año.

1. El primer flujo toma el año pasado. Crea un campo de texto para el año y un campo para el monto.
2. El segundo flujo hace lo mismo para este año, con exactamente los mismos dos nombres de campo.
3. `union` pone uno debajo del otro.
4. Un límite al final actúa sobre el flujo final.

Los valores de texto van entre comillas dobles. Los nombres de campo van entre comillas simples. Mezclarlos da un error.

Ejecuta la consulta después de cada línea nueva. SAQL solo muestra el último flujo, así que ves cada parte mientras la construyes. En el video, un nombre de flujo equivocado en la línea limit devuelve el resultado viejo. Revisa esto primero cuando un cambio parezca no hacer nada.

Antes de elegir Done, cambia de la tabla de nuevo a un tipo de gráfico. Los cambios posteriores a los filtros deben hacerse en el texto SAQL.
