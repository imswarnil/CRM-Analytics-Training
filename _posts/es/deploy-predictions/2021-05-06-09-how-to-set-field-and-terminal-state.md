---
title: Campo de predicción, estado terminal y variables accionables
nav: Campo y estado final
description: 'Los últimos pasos del asistente: guardar la puntuación en un campo, decir cuándo termina un registro, los segmentos y los campos que se pueden cambiar.'
lang: es
section: deploy-predictions
number: 9
slug: how-to-set-field-and-terminal-state
icon: flag
permalink: "/es/deploy-predictions/how-to-set-field-and-terminal-state/"
video: yS1hQtdjGr4
start: 1702.1
end: 1917.0
moments:
- at: 1702
  label: Crea un campo para la puntuación
- at: 1746
  label: Di cuándo termina un registro
- at: 1771
  label: 'Aquí: la cantidad ya está llena'
- at: 1795
  label: 'En ventas: cerrada'
- at: 1819
  label: Un segmento para cada modelo
- at: 1857
  label: Campos que los usuarios pueden cambiar
questions:
- q: "¿Por qué guardar una predicción en un campo si la página ya la muestra?"
  a: Los informes, las vistas de lista y la automatización necesitan un valor guardado. También lo necesitas para comparar después la predicción con el resultado real.
- q: "¿Qué estado terminal pondrías en una predicción del tiempo de resolución de un caso?"
  a: El caso está cerrado. Desde entonces se conoce el tiempo real, así que no hay nada que predecir y los dos valores se pueden comparar.
---
En el asistente quedan cuatro decisiones.

**El campo de predicción.** Es un campo personalizado del objeto que guarda la puntuación. Dale un nombre que los usuarios entiendan, como Predicted Quantity.

**El estado terminal.** Esta regla dice cuándo un registro está terminado. En Daily Sales: la cantidad es cero o más, así que alguien ya la llenó. En una oportunidad: está cerrada. Desde ahí no hace falta una predicción nueva, y la puntuación guardada puede compararse con lo que pasó.

**Segmentos.** Con un modelo te saltas esto. Con dos, cada uno recibe un filtro, para que cada registro vaya al correcto.

**Variables accionables.** Elige los campos que un usuario puede influir. Un gerente puede cambiar el descuento y la promoción, pero no puede mudar la tienda a otra ciudad. Si eliges la ciudad, la tarjeta da consejos absurdos.

Revisa los ajustes y haz clic en **Deploy**. Las etiquetas del asistente actual difieren un poco del video, así que lee cada paso antes de hacer clic en Next.
