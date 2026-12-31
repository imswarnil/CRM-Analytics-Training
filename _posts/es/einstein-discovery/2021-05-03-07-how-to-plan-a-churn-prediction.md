---
title: Planea una predicción de churn paso a paso
nav: 'Ejemplo: churn'
description: 'Usa las seis preguntas de planeación en el churn de clientes: define la marca, la ventana de tiempo, el nivel de filas, el historial y qué evitar.'
lang: es
section: einstein-discovery
number: 7
slug: how-to-plan-a-churn-prediction
icon: user-minus
permalink: "/es/einstein-discovery/how-to-plan-a-churn-prediction/"
video: 8j8znCSR_SU
start: 4.4
end: 127.6
moments:
- at: 4
  label: El problema y la marca
- at: 17
  label: Todo cliente se va algún día
- at: 45
  label: Usa una ventana de tiempo
- at: 57
  label: Una fila por cliente
- at: 82
  label: Deja fuera el motivo de churn
questions:
- q: "¿Cómo definirías una marca de churn para una predicción?"
  a: Átala a un período, por ejemplo "dejó de comprar en menos de 12 meses". Así cada cliente se juzga con la misma regla.
- q: "¿Qué es un aviso de indicador fuerte en Einstein Discovery?"
  a: Dice que una entrada explica casi todo el resultado. A menudo ese campo se llenó después del hecho, así que revísalo y normalmente quítalo.
---
Aquí están otra vez las seis preguntas de planeación, ahora con respuestas reales para un proyecto de churn.

- **Problema:** queremos que se vayan menos clientes.
- **Variable:** una marca que es verdadera cuando un cliente dejó de hacer negocios con nosotros.
- **Punto débil:** tarde o temprano todos se van. Así que agrega una ventana, por ejemplo uno, dos o tres años, y cuenta solo a los que se fueron dentro de ella.
- **Nivel de filas:** cada fila es un cliente.
- **Historial:** elige cuántos años cargar y asegúrate de que coincidan con la ventana.
- **Entradas:** campos que se podían conocer antes de que el cliente se fuera.

La trampa es el motivo de churn. Solo tiene valor en los clientes que ya se fueron, así que revela la respuesta. Einstein Discovery suele notarlo y muestra un aviso de indicador fuerte, pero es mejor que quites tú ese campo.

Todo esto toma una reunión corta. Hazlo antes de cargar datos, porque cambiar la definición después significa crear el dataset de nuevo.
