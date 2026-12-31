---
title: Puntúa muchos registros a la vez en Model Manager
nav: Puntuación masiva
description: Guardar registros uno por uno no sirve con miles. Encuentra el campo de predicción en Setup y deja que Model Manager puntúe todos los abiertos.
lang: es
section: deploy-predictions
number: 12
slug: how-to-score-many-records-at-once
icon: layers
permalink: "/es/deploy-predictions/how-to-score-many-records-at-once/"
video: yS1hQtdjGr4
start: 2260.0
end: 2473.2
moments:
- at: 2260
  label: El campo nuevo en Object Manager
- at: 2294
  label: Limpia campos de predicción viejos
- at: 2357
  label: Abre la predicción en Model Manager
- at: 2395
  label: Puntúa todo o solo los registros abiertos
- at: 2419
  label: Puntúa una parte con un filtro
- at: 2456
  label: Usa el campo en informes
questions:
- q: "¿Cuándo necesitas puntuar otra vez todos los registros?"
  a: Después de implementar un modelo nuevo o reentrenado. Si no, los registros viejos conservan la puntuación del modelo anterior y un informe mezcla ambos.
- q: "¿Puedes ejecutar una predicción en registros terminados, y por qué lo harías?"
  a: Sí, puedes incluirlos en un trabajo de puntuación. Comparar esas puntuaciones con los resultados conocidos muestra qué tan bien funciona el modelo, pero recuerda que quizá se entrenó con esos registros.
---
La puntuación es un campo personalizado normal. Lo encuentras en Setup, en Object Manager, entre los campos de Daily Sales. El video menciona un límite de tres de estos campos por objeto, así que borra una predicción que no uses antes de quitar su campo. Consulta el límite actual en Salesforce Help.

Un campo se escribe cuando se guarda un registro. Para miles de registros existentes necesitas un trabajo de puntuación:

1. Abre Model Manager y elige la predicción.
2. Haz clic en la opción para puntuar datos.
3. Elige qué registros: todos, solo los que no llegaron al estado terminal o una parte que filtres.
4. Inicia el trabajo. Corre en segundo plano.

En el ejemplo solo se puntúan las ventas con cantidad menor de 500.

Cuando el trabajo termina, el campo funciona como cualquier otro. Úsalo en un informe, o llévalo a un dataset y compara números predichos y reales. Un usuario con 200 oportunidades abiertas puede ordenar por él.
