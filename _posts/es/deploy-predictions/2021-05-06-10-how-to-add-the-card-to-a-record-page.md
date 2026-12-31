---
title: Agrega la tarjeta Einstein Predictions a una página
nav: Tarjeta en la página
description: Pon el componente Einstein Predictions en una página de registro Lightning, elige la predicción correcta y muéstralo primero a un grupo pequeño.
lang: es
section: deploy-predictions
number: 10
slug: how-to-add-the-card-to-a-record-page
icon: panel-right
permalink: "/es/deploy-predictions/how-to-add-the-card-to-a-record-page/"
video: yS1hQtdjGr4
start: 1916.8
end: 2110.5
moments:
- at: 1916
  label: Lo que verá el usuario final
- at: 1945
  label: Abre un registro de Daily Sales
- at: 1972
  label: Edita la página
- at: 1997
  label: Encuentra el componente
- at: 2010
  label: Elige la predicción
- at: 2025
  label: La puntuación aparece enseguida
- at: 2078
  label: Muéstrala primero a algunos usuarios
questions:
- q: Agregas el componente Einstein Predictions, pero no encuentras tu predicción. ¿Qué revisas?
  a: La predicción debe estar implementada en el mismo objeto que la página. Una sin objeto no aparece ahí. Comprueba además que esté activada en Model Manager.
- q: "¿Cómo puedes probar una predicción con diez usuarios antes del lanzamiento?"
  a: Define la visibilidad del componente en la página Lightning, por ejemplo con un permiso personalizado o un perfil. Los demás ven la página sin la tarjeta.
links:
- title: 'Trailhead: predice y mejora resultados'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
La predicción está implementada, pero los usuarios todavía no la ven. Un administrador la agrega a la página.

1. Abre cualquier registro de Daily Sales. Si la lista está vacía, cambia la vista de vistos recientemente a todos los registros.
2. Haz clic en el ícono de engranaje y elige **Edit Page**.
3. Arrastra **Einstein Predictions** a la página.
4. En las propiedades de la derecha, elige la predicción. Revisa el nombre, porque varias pueden parecerse.
5. Guarda y activa la página si Salesforce lo pide.

La tarjeta muestra una puntuación enseguida, con razones y sugerencias. Las calcula cuando se abre la página. No es lo mismo que el campo guardado, que se llena de otra forma.

¿No estás seguro de que el modelo esté listo? Usa los ajustes de visibilidad del componente y muéstralo a pocas personas. Se suele llamar lanzamiento oculto (dark launch). Juntas comentarios y vigilas la precisión, mientras nadie más cambia su trabajo por un número en el que todavía no confías.
