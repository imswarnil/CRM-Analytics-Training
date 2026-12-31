---
title: Crea un micrográfico de tendencia con línea predictiva
nav: Tendencia y proyección
description: Haz una pequeña línea de tiempo de ventas ganadas por mes, déjala solo con la línea y usa la línea predictiva para separar el pasado del futuro.
lang: es
section: dashboards
number: 16
slug: how-to-build-a-trend-micro-chart
icon: chart-spline
permalink: "/es/dashboards/how-to-build-a-trend-micro-chart/"
video: 947dd51bXE4
start: 898.3
end: 1123.9
moments:
- at: 898
  label: Gráficos pequeños arriba
- at: 924
  label: Shift aparta los otros widgets
- at: 949
  label: Agrupa por año y mes
- at: 974
  label: Deja solo las oportunidades ganadas
- at: 989
  label: Elige el gráfico de línea de tiempo
- at: 1018
  label: Quita ejes y títulos
- at: 1042
  label: Agrega la línea predictiva
questions:
- q: "¿La línea predictiva de un gráfico de línea de tiempo calcula un pronóstico?"
  a: No. Solo marca la fecha desde la cual los valores se dibujan como futuros. Para calcular un pronóstico, usa la sentencia timeseries en SAQL.
- q: "¿Qué va en un micrográfico?"
  a: Una medida y su dirección. Deja fuera ejes, leyendas y líneas de cuadrícula, y enlaza a un dashboard con los detalles.
snippets:
- title: Oportunidades ganadas por mes
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'IsWon' == "true";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', count() as 'count';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
links:
- title: 'Salesforce Developers: timeseries en SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
Un micrográfico es una imagen pequeña de una dirección.

1. Arrastra un gráfico a la parte de arriba de la página. Si el espacio está ocupado, mantén **Shift** mientras arrastras y los otros widgets se hacen a un lado.
2. Cuenta las filas y agrúpalas por la fecha de cierre, por año y mes.
3. Filtra las oportunidades ganadas.
4. Elige el gráfico de línea de tiempo. Trata el grupo como fechas reales, así que los meses se muestran bien.
5. Presiona Done. Luego quita los títulos de los ejes y todo lo del eje Y.

**La línea predictiva** está en los ajustes del eje X. Recibe una fecha, hoy de forma predeterminada, y dibuja los valores posteriores de otra manera. Aquí no se calcula nada. El gráfico solo muestra que los puntos posteriores aún no son definitivos, por ejemplo ventas con fecha de cierre en el futuro.

Si la activas y no ves ningún cambio, la fecha está fuera de tus datos. En el video los datos son viejos, así que la fecha se mueve hacia atrás.
