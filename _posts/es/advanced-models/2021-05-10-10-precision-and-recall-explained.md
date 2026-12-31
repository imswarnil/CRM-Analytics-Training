---
title: 'Exactitud, precisión y recall: elige el umbral correcto'
nav: Precisión y recall
description: Una puntuación se vuelve sí o no solo con un umbral. Aprende cómo cambian con él la exactitud, la precisión y el recall, y cuál conviene a tu caso.
lang: es
section: advanced-models
number: 10
slug: precision-and-recall-explained
icon: target
permalink: "/es/advanced-models/precision-and-recall-explained/"
video: 1vYfxiqKStU
start: 122.6
end: 303.3
moments:
- at: 122
  label: Tres métricas en las que fijarse
- at: 156
  label: Un umbral convierte la puntuación en sí o no
- at: 169
  label: La matriz de confusión
- at: 196
  label: 'Precisión: no malgastes dinero'
- at: 261
  label: 'Recall: no te pierdas una venta'
questions:
- q: "¿Cuándo te importa más la precisión que el recall?"
  a: Cuando un sí equivocado es caro, como un regalo costoso o una visita. Cuando es peor perder un sí, como en un fraude o un cliente a punto de irse, quieres un recall alto.
- q: "¿Qué pasa con la precisión y el recall al subir el umbral?"
  a: El recall baja o se mantiene, porque menos registros se marcan como sí. La precisión suele subir, porque quedan solo los más seguros.
- q: "¿Por qué un 95% de exactitud puede ser un mal resultado?"
  a: Si solo el 5% de los clientes se va, un modelo que siempre dice "se queda" tiene 95% de exactitud y no encuentra a nadie. Revisa también el recall y la precisión en el grupo raro.
snippets:
- title: Las fórmulas
  lang: text
  code: |
    TP = predicted yes, was yes    FP = predicted yes, was no
    FN = predicted no,  was yes    TN = predicted no,  was no

    accuracy  = (TP + TN) / (TP + TN + FP + FN)
    precision = TP / (TP + FP)
    recall    = TP / (TP + FN)
    F1        = 2 * precision * recall / (precision + recall)
links:
- title: 'Trailhead: evaluar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: 'Einstein Discovery: ¿qué tan bueno es mi modelo en realidad?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Un modelo da una puntuación entre 0 y 1. Para actuar necesitas un sí o un no, así que eliges un umbral. Todo lo que queda por encima es un sí.

Una matriz de confusión cuenta entonces cuatro casos: sí correcto, no correcto, sí equivocado y no equivocado. De ella salen tres métricas.

- **La exactitud** (accuracy) es la parte de todas las respuestas que fueron correctas. En el ejemplo, un umbral de 0.56 da cerca de 74%.
- **La precisión** pregunta cuántas de tus respuestas sí fueron correctas. Pon el umbral muy alto y casi cada elección es buena, pero eliges solo cinco ventas. Esto sirve para una campaña cara.
- **El recall** pregunta cuántas ganadas reales encontraste. Pon el umbral bajo y las atrapas casi todas, y aun así descartas las ventas sin esperanza.

Ningún ajuste es el mejor para todos. Un equipo de ventas que cobra por comisión no aceptará una lista de cinco ventas. Pregunta qué cuesta más, un sí equivocado o un sí perdido, antes de elegir.

F1, F2 y F0.5 combinan precisión y recall en un solo número, con pesos distintos.
