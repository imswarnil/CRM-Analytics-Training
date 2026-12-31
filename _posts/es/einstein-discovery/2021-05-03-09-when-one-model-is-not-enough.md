---
title: 'Cuándo un modelo no basta: ventas y churn'
nav: Cuándo dividir
description: Las ventas tempranas y tardías tienen datos distintos, y churn puede significar muchas cosas. Aprende cuándo crear varios modelos en lugar de uno.
lang: es
section: einstein-discovery
number: 9
slug: when-one-model-is-not-enough
icon: split
permalink: "/es/einstein-discovery/when-one-model-is-not-enough/"
video: 8j8znCSR_SU
start: 399.3
end: 763.1
moments:
- at: 399
  label: La versión simple de puntuar ventas
- at: 462
  label: No todas las ventas son iguales
- at: 508
  label: Tres modelos para tres fases
- at: 552
  label: Divide por monto o tipo de cuenta
- at: 618
  label: "¿Qué significa churn aquí?"
- at: 723
  label: Decide el experto
questions:
- q: "¿Por qué crearías modelos separados para oportunidades tempranas y tardías?"
  a: Las tardías tienen actividades, miembros del equipo y descuentos que las tempranas aún no tienen. Un solo modelo mezclaría los dos grupos y usaría campos vacíos en muchas filas.
- q: "¿Cuál es el riesgo de dividir los datos en demasiados modelos?"
  a: Cada modelo recibe menos filas, y Einstein Discovery necesita al menos 400 filas con resultado conocido. Además hay más modelos que vigilar y actualizar.
---
"Dime si esta venta se va a cerrar" suena a un dataset y un modelo. Mira más de cerca.

Una oportunidad nueva tiene pocas actividades y casi ningún descuento. Una a mitad del proceso puede tener 20 o 30 campos llenos más. Una cerca del final tiene todavía más. Así que puede ser mejor crear un modelo por cada grupo de etapas.

El churn tiene un problema parecido. Antes de predecirlo, pregunta:

- ¿El cliente se fue del todo o canceló un producto?
- ¿Cuántos productos cancelados cuentan como churn?
- ¿Esperamos a que se vayan o reaccionamos cuando baja el uso?

Cada respuesta da una columna de resultado distinta, y quizá un modelo distinto.

Una persona de ventas o de servicio con experiencia ve estas diferencias más rápido que cualquier herramienta, así que súmala pronto al proyecto. Pero no dividas solo porque puedes. Cada grupo necesita suficientes filas, y cada modelo extra es una cosa más que mantener.
