---
title: Implementa una predicción sin un objeto de Salesforce
nav: Implementar sin objeto
description: 'Para puntuar un dataset o llamar a una predicción por API, implementa el mismo modelo sin objeto. El asistente es más corto: sin campos ni estado final.'
lang: es
section: deploy-predictions
number: 14
slug: how-to-deploy-without-an-object
icon: package
permalink: "/es/deploy-predictions/how-to-deploy-without-an-object/"
video: rrJG90wzjqw
start: 134.7
end: 319.1
moments:
- at: 134
  label: Puntúa un dataset
- at: 168
  label: Prueba el modelo en silencio
- at: 182
  label: Una lista de mejores ventas en un dashboard
- at: 209
  label: Se necesita una segunda predicción
- at: 253
  label: Implementa otra vez el mismo modelo
- at: 284
  label: Elige ningún objeto de Salesforce
questions:
- q: Un vendedor quiere ver primero las ventas más prometedoras. ¿Basta la tarjeta en la página de registro?
  a: No, porque la tarjeta muestra una venta a la vez. Puntúa todas las abiertas, muéstralas en una lista o dashboard ordenado y usa la tarjeta para los detalles.
- q: "¿Puede el mismo modelo estar detrás de dos predicciones?"
  a: Sí. Puedes implementarlo una vez para un objeto y otra sin él. Cuando mejores el modelo, actualiza las dos, o darán respuestas distintas.
---
Una tarjeta sirve para un registro. Un vendedor con 80 oportunidades abiertas quiere una lista con las mejores arriba. Para eso agregas la predicción a un dataset y creas un dashboard sobre él.

También sirve para probar. Puntúa los datos cada día, no se lo digas a nadie y mira qué tan cerca queda el modelo de los resultados reales.

La predicción del video anterior pertenece al objeto Daily Sales. Para un dataset implementas el mismo modelo una segunda vez:

1. Abre el modelo y haz clic en **Deploy Model**.
2. Crea una predicción nueva. Pon algo como EXT en el nombre, para distinguir las dos.
3. Elige implementar sin conectar a un objeto de Salesforce.
4. Define los segmentos si tienes varios modelos y los campos que los usuarios pueden cambiar.
5. Implementa.

En esta versión no hay asignación de campos, campo de predicción ni estado terminal. Conectas las columnas después, donde uses la predicción. La API también puede usarla.
