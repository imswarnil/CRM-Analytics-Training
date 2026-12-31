---
title: 'Cuentas sin oportunidades: relaciónalas en SAQL'
description: "¿Qué cuentas no tienen oportunidades? Relaciona cuentas y oportunidades con un cogroup left. Las que no tienen pareja muestran un valor vacío."
lang: es
section: saql
number: 10
slug: how-to-match-accounts-and-opportunities
nav: Encuentra los huecos
icon: unplug
permalink: "/es/saql/how-to-match-accounts-and-opportunities/"
video: i0cy9wol9Oo
start: 0.8
end: 305.0
moments:
- at: 0
  label: Preguntas sobre lo que falta
- at: 40
  label: "¿Receta o consulta?"
- at: 77
  label: Prepara las dos consultas
- at: 134
  label: Revisa los nombres de datasets y campos
- at: 221
  label: Escribe el cogroup left
- at: 262
  label: Lee los valores vacíos
questions:
- q: "¿Cuándo conviene buscar cuentas sin oportunidades en una receta y no en SAQL?"
  a: Cuando los datasets son muy grandes o muchos dashboards necesitan la respuesta. La receta lo calcula una vez, y el dashboard solo filtra por una marca.
- q: "¿Por qué las cuentas deben estar a la izquierda en este cogroup?"
  a: Un cogroup left conserva todos los grupos del primer flujo. Las cuentas son lo que quieres conservar, incluso sin coincidencia.
snippets:
- title: Cada cuenta, con su coincidencia
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = limit q 2000;
links:
- title: 'Guía de SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
"Muéstrame todas las cuentas sin oportunidades" es un pedido común, y difícil, porque pides registros que no existen. Un gráfico normal sobre oportunidades no puede mostrarlas.

La idea es relacionar dos listas y mirar los huecos:

1. Pon en el dashboard una consulta sobre cuentas y otra sobre oportunidades, ambas por nombre de cuenta.
2. En SAQL, carga ambos datasets.
3. Usa `cogroup` con `left`, para que cada cuenta se quede, con o sin coincidencia.
4. Muestra el nombre de cuenta de ambos lados y un conteo.

Las cuentas con ventas tienen un nombre en ambas columnas. Las otras tienen un null en la segunda. Esas son las cuentas que buscas.

Revisa los nombres antes de ejecutar. `opportunity` y `opportunities` pueden existir ambos en una org, y el campo de cuenta puede llamarse `Account.Name` o `AccountId.Name`.

Con decenas de millones de filas, haz esto en una receta en lugar de en cada carga de página.
