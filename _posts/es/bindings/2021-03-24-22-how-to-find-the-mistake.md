---
title: 'Depura un binding: un corchete faltante y más errores'
description: 'El nuevo binding de result da error. Sigue una forma tranquila de revisarlo: ID de consulta, nombres de campo, comillas escapadas y cada corchete.'
lang: es
section: bindings
number: 22
slug: how-to-find-the-mistake
nav: Encuentra el error
icon: search
permalink: "/es/bindings/how-to-find-the-mistake/"
video: _PUHjhqmH9I
start: 495.1
end: 710.0
moments:
- at: 495
  label: La primera prueba falla
- at: 511
  label: Revisa los nombres
- at: 568
  label: Encuentra el corchete que falta
- at: 601
  label: El filtro funciona
- at: 629
  label: Agrégalo a cada gráfico
- at: 655
  label: Vigila las filas y la velocidad
questions:
- q: Un binding muestra un error. ¿En qué orden lo revisas?
  a: Primero el ID de consulta, luego los nombres de campo, después comillas y corchetes, y al final si la forma encaja. Compararlo con un binding que funciona es la prueba más rápida.
- q: Agregaste un binding de result a un gráfico. ¿Por qué los otros no reaccionan?
  a: El binding es un filtro dentro de una consulta. Cada consulta que deba seguir el clic necesita su copia.
snippets:
- title: El error y el arreglo
  lang: js
  code: |
    // the square bracket after the field is not closed
    column(Result_Step_1.result, ["Opportunity.Name").asObject()

    // correct
    column(Result_Step_1.result, ["Opportunity.Name"]).asObject()
links:
- title: Errores de interacciones
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
El binding se escribe a mano y el widget muestra un error. Le pasa a todos. Revisa en un orden fijo en lugar de cambiar cosas al azar:

1. **El ID de consulta.** Búscalo en el archivo. Si la única coincidencia es tu binding, el ID está mal.
2. **Los nombres de campo.** Compáralos con la consulta de origen, incluidas mayúsculas y puntos.
3. **Las comillas.** Dentro del JSON cada una necesita una barra invertida.
4. **Los corchetes.** La función `column` necesita un corchete y un paréntesis al final, antes de `.asObject()`. Aquí faltaba uno.

Tras el arreglo, un clic en "Accessories" muestra solo las industrias con ventas de accesorios.

Funciona solo en un gráfico. Copia el filtro en cada consulta de oportunidades que deba seguir el clic.

No agregues demasiados. Cada clic corre primero la consulta oculta y luego los gráficos, y los usuarios sienten esa espera. Una consulta oculta puede servir a varios gráficos.
