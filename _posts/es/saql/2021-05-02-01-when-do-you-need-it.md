---
title: "¿Cuándo necesitas SAQL?"
description: SAQL es el lenguaje de consultas detrás de cada gráfico de CRM Analytics. Haz todo lo que puedas en una tabla comparativa y usa SAQL solo para el resto.
lang: es
section: saql
number: 1
slug: when-do-you-need-it
nav: Cuándo escribir SAQL
icon: lightbulb
permalink: "/es/saql/when-do-you-need-it/"
video: jBpda8PQX58
start: 3
end: 157
moments:
- at: 3
  label: Qué es SAQL
- at: 28
  label: Mira primero la tabla comparativa
- at: 70
  label: Total acumulado, rango y cambio
- at: 125
  label: Dónde corre la consulta
- at: 155
  label: Qué significan las letras
questions:
- q: "¿Qué pruebas antes de escribir SAQL?"
  a: Primero un gráfico normal, luego una tabla comparativa con sus fórmulas y filtros de columna. Si el valor es de filas individuales y muchos dashboards lo necesitan, créalo en la receta.
- q: "¿Dónde corre una consulta SAQL?"
  a: En el motor de consultas de CRM Analytics, cuando la lente o el dashboard piden datos. No cambia el dataset.
snippets:
- title: Qué es en SAQL un gráfico de barras simple
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 2000;
links:
- title: 'Guía de SAQL: escribe tu primera consulta'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL es la sigla de Salesforce Analytics Query Language. Cada gráfico que creas con clics se convierte en SAQL por detrás. Escribirlo tú significa que cambias ese texto.

Avanza paso a paso antes de escribir nada:

1. ¿Puede un gráfico normal responder la pregunta?
2. Si no, ¿puede una **tabla comparativa** (compare table)? Tiene totales acumulados, rangos, cambio respecto al período anterior, ventanas móviles y un filtro aparte para cada columna.
3. ¿Debe el valor ser un campo del dataset, creado en una receta?
4. Si la respuesta sigue siendo no, usa SAQL.

Aun así, empieza en la tabla comparativa. Crea las columnas y filtros que puedas, y abre la vista SAQL después. Obtienes gratis los nombres de campo y filtros de fecha correctos, y solo cambias la última parte.

Una consulta corre otra vez cada vez que alguien abre o filtra el dashboard. Un cálculo pesado que es igual para todos es mejor hacerlo una vez, durante la carga de datos.
