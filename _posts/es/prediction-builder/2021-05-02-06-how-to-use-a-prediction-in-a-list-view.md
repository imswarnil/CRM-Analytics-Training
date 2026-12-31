---
title: Activa una predicción y úsala en una vista de lista
description: Activa la predicción, espera las puntuaciones, agrega el campo a una vista de lista y ordénala para contactar primero a los clientes de mayor riesgo.
lang: es
section: prediction-builder
number: 6
slug: how-to-use-a-prediction-in-a-list-view
nav: Activa y usa puntuaciones
icon: list-ordered
permalink: "/es/prediction-builder/how-to-use-a-prediction-in-a-list-view/"
video: xnCiaQRCIX8
start: 653.4
end: 754.6
moments:
- at: 653
  label: Activa la predicción
- at: 675
  label: Espera las primeras puntuaciones
- at: 697
  label: Agrega la puntuación a una vista de lista
- at: 711
  label: Ordena y decide a quién llamar primero
questions:
- q: "¿Dónde puedes usar el campo de predicción después de activarlo?"
  a: 'Casi en cualquier lugar donde sirva un campo personalizado: vistas de lista, informes, diseños de página y flujos. Por ejemplo, un flujo puede crear una tarea cuando la puntuación supera 80.'
- q: "¿Cómo compruebas que una predicción funciona en la vida real?"
  a: Espera a que los registros puntuados terminen y compara. En un informe, agrúpalos por rango de puntuación y mira si las puntuaciones altas de verdad tuvieron más resultados sí.
- q: Activaste una predicción, pero el campo está vacío. ¿Qué revisas?
  a: Primero dale tiempo, porque puntuar puede tardar hasta una hora. Luego comprueba que el registro esté en el segmento, que no sea uno de los ejemplos y que tengas acceso al campo.
---
Cuando el scorecard se vea bien, vuelve a Prediction Builder y activa la predicción. Einstein empieza a llenar el campo en tus registros abiertos. La primera ronda puede tardar hasta una hora, así que es normal ver el campo vacío justo después de activarla.

Luego pon la puntuación donde la gente ya trabaja:

1. Crea una vista de lista de facturas pendientes.
2. Agrega el campo de predicción como columna.
3. Ordénalo de mayor a menor.

Los clientes con más probabilidad de pagar tarde quedan arriba, y el equipo de cuentas sabe a quién contactar primero.

Algunas cosas que acordar con el equipo:

- Qué puntuación es lo bastante alta para actuar.
- Cuál es la acción, como un recordatorio amable o una llamada.
- Quién mira la lista y con qué frecuencia.

Diles que el número es una probabilidad. Un cliente con puntuación alta aún puede pagar a tiempo. Después de unas semanas, compara las puntuaciones con lo que pasó de verdad.
