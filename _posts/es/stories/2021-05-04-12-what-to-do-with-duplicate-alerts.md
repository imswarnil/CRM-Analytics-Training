---
title: 'Alertas de predictor fuerte y duplicados: qué hacer'
nav: Predictor y duplicados
description: 'Dos alertas piden decidir: una columna que predice demasiado bien y dos que dicen lo mismo. Cómo revisar cada una y actuar.'
lang: es
section: stories
number: 12
slug: what-to-do-with-duplicate-alerts
icon: copy
permalink: "/es/stories/what-to-do-with-duplicate-alerts/"
video: N1Z7GYS16Ug
start: 492.3
end: 716.6
moments:
- at: 492
  label: Una columna que sabe demasiado
- at: 512
  label: 'Ejemplo: el motivo de churn'
- at: 525
  label: 35% de la ciudad no es problema
- at: 582
  label: Marca columnas sensibles
- at: 609
  label: Promoción y descuento van juntos
- at: 689
  label: "¿Conservar una o ambas?"
questions:
- q: Una alerta de predictor fuerte muestra 99% en una columna. ¿Qué sospechas?
  a: Fuga de datos (data leakage). La columna probablemente se llena después de conocer el resultado, o se calcula a partir de él, así que estará vacía cuando necesites una predicción real.
- q: "¿Cómo terminan siendo duplicadas dos columnas en datos de negocio?"
  a: A menudo por una regla, por ejemplo cada cupón lleva 10% de descuento. También puede ser un código y su nombre, o un valor calculado desde otra columna.
---
**Predictor más fuerte.** Esta alerta dice que una columna sola dice mucho del resultado. Piensa en un modelo de churn con un motivo de churn. El motivo existe solo en los clientes que se fueron, así que la columna revela la respuesta y debe salir.

Aquí la alerta es por la ciudad, con 35%. La ciudad se conoce antes de la venta, y 35% no se acerca a la certeza. Así que no hay fuga. Quítala como prueba si quieres y compara las dos versiones.

**Duplicados.** Esta alerta dice que promoción y descuento se comportan igual. Quizá cada cupón viene con 10% de descuento. Entonces el modelo no puede saber cuál de los dos hace la diferencia.

Pregunta al negocio si hay una regla:

- **Sí, siempre el mismo par.** Conserva una columna.
- **No, solo pasó así.** Conserva ambas y compara la calidad del modelo con y sin.

Una alerta es una pregunta, no una orden. La herramienta ve números que se mueven juntos, pero no sabe por qué.
