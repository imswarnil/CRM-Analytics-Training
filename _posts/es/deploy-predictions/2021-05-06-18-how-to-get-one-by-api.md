---
title: 'Predicción por API: puntuación, razones y mejoras'
nav: Predecir por API
description: Otro sistema envía valores de campos a Salesforce y recibe una predicción. Mira la solicitud y los ajustes para obtener razones y mejoras.
lang: es
section: deploy-predictions
number: 18
slug: how-to-get-one-by-api
icon: braces
permalink: "/es/deploy-predictions/how-to-get-one-by-api/"
video: rrJG90wzjqw
start: 997.8
end: 1100.7
moments:
- at: 997
  label: La tercera forma de usar una predicción
- at: 1010
  label: Envía campos, recibe una respuesta
- at: 1023
  label: Lo que el dataflow no devuelve
- at: 1039
  label: Dónde está la documentación
- at: 1068
  label: Las tres formas juntas
questions:
- q: Tu llamada a la API devuelve una puntuación, pero sin razones. ¿Por qué?
  a: 'Desde la versión 50.0 de la API, de forma predeterminada solo se devuelve la predicción. Pide más en los ajustes: maxMiddleValues para las razones y maxPrescriptions para las mejoras.'
- q: "¿Cuántos registros de Salesforce puedes puntuar en una solicitud de API?"
  a: Hasta 200 ID de registro. Para más, divídelos en varias solicitudes o usa un trabajo de puntuación masiva.
snippets:
- title: Solicitud a POST /smartdatadiscovery/predict
  lang: json
  code: |
    {
      "predictionDefinition": "YOUR_PREDICTION_ID",
      "type": "RawData",
      "columnNames": ["City", "Month", "Item", "Promotion", "Discount"],
      "rows": [["Boston", "August", "Sunglasses", "None", "0.05"]],
      "settings": { "maxMiddleValues": 3, "maxPrescriptions": 3 }
    }
links:
- title: 'Trailhead: obtener predicciones con solicitudes REST'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
Una tienda web o una herramienta de planeación pueden usar la misma predicción. Envían una solicitud a Salesforce con tres cosas: el ID de la predicción, los nombres de las columnas y una o más filas de valores. La respuesta tiene una predicción por cada fila, en el mismo orden.

También puedes enviar los ID de registros de Salesforce, si la predicción pertenece a ese objeto. Entonces Salesforce lee los valores él mismo.

La API puede devolver la puntuación, las razones principales y las mejoras sugeridas. Las dos últimas hay que pedirlas en los ajustes. El dataflow de este video da solo la puntuación.

Necesitas una licencia que incluya Einstein Discovery y un desarrollador para construir la llamada.

Ahora conoces las tres formas:

- **Página de registro**, para decidir sobre un registro
- **Dataset**, para listas, dashboards y pruebas silenciosas
- **API**, para todo lo que está fuera de Salesforce

Todas pueden usar el mismo modelo, así que lo entrenas una vez y eliges el lugar que le conviene al usuario.
