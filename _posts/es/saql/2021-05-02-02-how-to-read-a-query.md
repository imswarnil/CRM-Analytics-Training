---
title: 'Estructura SAQL: load, group, foreach, limit'
description: 'Lee una consulta SAQL línea por línea: carga el dataset, filtra pronto, agrupa, crea las columnas con foreach y luego ordena, salta y limita filas.'
lang: es
section: saql
number: 2
slug: how-to-read-a-query
nav: Lee una consulta
icon: list-ordered
permalink: "/es/saql/how-to-read-a-query/"
video: jBpda8PQX58
start: 157
end: 341
moments:
- at: 157
  label: Cuándo tiene sentido SAQL
- at: 181
  label: 'load: elige el dataset'
- at: 211
  label: 'group: de muchas filas a pocas'
- at: 225
  label: 'foreach: una línea por grupo'
- at: 240
  label: Filtra antes o después
- at: 267
  label: 'offset: salta filas'
- at: 311
  label: Dónde encontrar la consulta
questions:
- q: "¿Qué hace una sentencia foreach?"
  a: Define las columnas del resultado. Para cada fila o grupo crea los campos que listas, con un nombre después de as. Este paso se llama proyección.
- q: "¿Cuál es la diferencia entre un filtro antes y después de foreach?"
  a: Antes de foreach, quita filas del dataset antes del cálculo, lo que además es más rápido. Después, quita filas terminadas y puede usar columnas calculadas como una suma.
- q: "¿Cuántas filas devuelve una consulta SAQL sin sentencia limit?"
  a: Hasta 10,000. Las consultas hechas en el diseñador normalmente tienen un límite de 2,000 en el texto.
snippets:
- title: Todas las partes usuales en orden
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by 'Account.Type' == "Customer";
    q = group q by 'Owner.Name';
    q = foreach q generate 'Owner.Name' as 'Owner.Name', sum('Amount') as 'sum_Amount';
    q = filter q by 'sum_Amount' > 1000000;
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Guía de SAQL: escribe tu primera consulta'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
Lee una consulta SAQL de arriba abajo. Cada línea toma un conjunto de filas, lo cambia y le da un nombre. Ese nombre suele ser `q` en todas las líneas, pero puede ser cualquiera.

1. **load** abre el dataset.
2. **filter** conserva las filas que necesitas. Hazlo pronto, porque menos filas hacen más rápido cada paso posterior.
3. **group** junta filas, por ejemplo un grupo por cada división.
4. **foreach** construye la salida: una fila por grupo, con las columnas que nombras.
5. **order** ordena.
6. **offset** salta filas. Rara vez lo necesitas, pero sirve para "todo después de los diez primeros".
7. **limit** se detiene tras una cantidad de filas.

Un filtro también puede venir después de `foreach`. Entonces trabaja sobre resultados terminados, por ejemplo solo divisiones por encima de un millón.

Para verlo en tu org, crea cualquier gráfico y cambia la lente al modo SAQL. Cambia una cosa en el gráfico y revisa qué línea cambió.
