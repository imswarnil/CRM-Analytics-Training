---
title: Seis preguntas antes de crear un modelo
nav: Seis preguntas clave
description: Planea un proyecto de Einstein Discovery con seis preguntas sobre el problema, el resultado, el nivel de detalle, el período y las entradas.
lang: es
section: einstein-discovery
number: 6
slug: what-to-ask-before-you-build-a-model
icon: list-checks
permalink: "/es/einstein-discovery/what-to-ask-before-you-build-a-model/"
video: R1xLX3gdl0Q
start: 1300.1
end: 1612.2
moments:
- at: 1300
  label: Por qué usar una plantilla
- at: 1334
  label: '1 y 2: problema y variable'
- at: 1392
  label: '3: ¿es sólida la variable?'
- at: 1477
  label: '4: ¿una fila por qué?'
- at: 1506
  label: '5: ¿cuánto hacia atrás?'
- at: 1532
  label: '6: ¿qué entradas?'
questions:
- q: "¿Cómo eliges cuántos años de historial usar para entrenar?"
  a: Usa el período que todavía se parece al negocio de hoy. Si el producto, los precios o el proceso cambiaron hace dos años, las filas más viejas pueden enseñar reglas que ya no aplican.
- q: "¿Por qué un dataset de churn debe tener una fila por cliente?"
  a: El modelo trata cada fila como una observación. Si un cliente aparece muchas veces, cuenta más que los demás y el resultado deja de tratar de clientes.
links:
- title: 'Trailhead: conoce Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
Responde estas seis preguntas en papel antes de abrir la herramienta:

1. **¿Qué problema queremos resolver?** Acuerda uno, aunque la reunión te dé diez.
2. **¿Qué variable lo mide?** Para clientes perdidos, podría ser una marca de churn.
3. **¿Tiene algo mal esa variable?** Todo cliente se va algún día, así que una marca sin límite de tiempo dice poco. "Se fue en menos de un año" es mejor. En una promoción, decide si mides después de un día o de una semana.
4. **¿Qué representa una fila?** Un cliente o una oportunidad, sin repeticiones.
5. **¿Cuánto historial necesitamos?** Deja fuera los años en que el negocio funcionaba distinto.
6. **¿Qué entradas tienen sentido?** Usa solo lo que se conoce en el momento de la predicción.

La última pregunta atrapa a muchos. El motivo de pérdida se llena después de cerrar una venta. Con ese campo, el modelo se ve casi perfecto en las pruebas y no sirve con ventas abiertas, donde el campo sigue vacío.
