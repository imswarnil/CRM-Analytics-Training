---
title: Implementa un modelo en un objeto y asigna sus campos
nav: Objeto y campos
description: Empieza la implementación, elige el objeto y conecta cada columna del modelo con un campo. Si un valor no está en el objeto, léelo de otro dataset.
lang: es
section: deploy-predictions
number: 8
slug: how-to-map-fields-to-an-object
icon: cable
permalink: "/es/deploy-predictions/how-to-map-fields-to-an-object/"
video: yS1hQtdjGr4
start: 1544.3
end: 1702.3
moments:
- at: 1544
  label: Ponle nombre a la predicción nueva
- at: 1595
  label: Relaciona columnas con campos
- at: 1621
  label: Un valor que el objeto no tiene
- at: 1659
  label: Lo que falta al puntuar
- at: 1672
  label: Léelo de un segundo dataset
- at: 1696
  label: Ejemplos de ventas y servicio
questions:
- q: El modelo usa la cantidad de casos abiertos, pero la oportunidad no tiene ese campo. ¿Cómo puedes puntuarla igual?
  a: Mantén un dataset pequeño con la cantidad de casos por cuenta y conéctalo al asignar campos con una clave compartida. Otra forma es guardar el número en un campo del objeto.
- q: "¿Por qué a veces la asignación de campos se completa sola?"
  a: Los nombres de las columnas del modelo coinciden con los de los campos del objeto. Revisa igual cada par, porque un nombre parecido puede tener datos distintos.
links:
- title: 'Trailhead: implementar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Haz clic en **Deploy Model** y sigue el asistente.

1. **Nombra la predicción.** Después la elegirás en una lista, así que pon un nombre claro.
2. **Elige el objeto.** Aquí es Daily Sales. También hay una opción sin objeto, para datasets y la API.
3. **Asigna los campos.** Cada columna del modelo necesita un campo del objeto. Si los nombres coinciden, el asistente lo hace por ti.

El paso 3 puede traer una sorpresa. Supón que entrenaste con la temperatura de cada día, tomada de un archivo del clima. El objeto Daily Sales no tiene temperatura. Cuando se puntúe un registro nuevo, el modelo no recibe nada en esa columna, y el resultado es peor.

La solución es un segundo dataset con los valores que faltan. Le dices al asistente qué campo une los dos, por ejemplo un ID compartido, y lee la temperatura desde ahí. Actualiza ese dataset con frecuencia.

Casos típicos son la cantidad de actividades de una oportunidad o la cantidad de casos de soporte de un cliente.
