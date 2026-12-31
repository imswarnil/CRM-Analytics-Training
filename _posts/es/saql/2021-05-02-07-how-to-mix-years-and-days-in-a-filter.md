---
title: Mezcla años y días en un filtro de fecha
description: El filtro de fecha relativo usa una unidad en ambos extremos. Edítalo en el JSON del dashboard para ir del inicio del año a días contados desde hoy.
lang: es
section: saql
number: 7
slug: how-to-mix-years-and-days-in-a-filter
nav: Mezcla unidades
icon: calendar-cog
permalink: "/es/saql/how-to-mix-years-and-days-in-a-filter/"
video: jBpda8PQX58
start: 1270.0
end: 1430.6
moments:
- at: 1270
  label: Qué ofrece el filtro de fecha
- at: 1310
  label: Un rango que no puede hacer
- at: 1340
  label: Crea un filtro parecido
- at: 1356
  label: Cambia los números en el JSON
- at: 1398
  label: Prueba con tus propias fechas
questions:
- q: En un filtro de fecha relativo, ¿qué significan ["year", 0] y ["day", -30]?
  a: El primero es el año actual y el segundo el día de hace 30 días. Cero es el período actual, el signo menos va hacia atrás y el más hacia adelante.
- q: "¿Editar el JSON es la única forma de mezclar unidades de fecha?"
  a: No. En SAQL puedes escribir un rango de "current year" a "30 days ago". El cambio en el JSON mantiene la consulta en forma compacta.
snippets:
- title: Los dos pares del filtro JSON
  lang: text
  code: |
    ["year", 0], ["day", 0]      start of this year until today
    ["year", 0], ["day", -30]    start of this year until 30 days ago
    ["quarter", -1], ["day", 0]  start of last quarter until today
- title: El mismo rango en SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."30 days ago"];
links:
- title: 'Guía de SAQL: filtros por tiempo'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
Con fechas relativas en la ventana de filtro, ambos extremos usan normalmente la misma unidad: año a año, trimestre a trimestre. La única excepción es un rango que termina hoy. No puedes elegir "desde el inicio de este año hasta hace 30 días".

Igual puedes lograrlo sin reescribir la consulta:

1. Crea una consulta y elige el filtro más parecido, el año actual hasta hoy.
2. Ponle a la consulta un nombre que puedas volver a encontrar.
3. Abre el JSON del dashboard y busca el nombre.
4. En el filtro ves dos pares, cada uno con una unidad y un número. Cero significa el actual.
5. Cambia el segundo número a -30, o cambia la unidad a trimestre o mes.
6. Elige Done y revisa el gráfico.

Un gráfico vacío no siempre significa un error. Los datos de una org de práctica pueden ser viejos, y entonces ningún registro cae en el rango. Prueba un rango más amplio antes de buscar un error.
