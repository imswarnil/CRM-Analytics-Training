---
title: Edita un modelo implementado y halla su ID de predicción
nav: Ajustes del modelo
description: Corrige columnas faltantes, desactiva un modelo, abre la historia detrás y copia el ID de predicción, todo en Model Manager y sin implementar de nuevo.
lang: es
section: model-manager
number: 2
slug: how-to-edit-a-deployed-model
icon: settings-2
permalink: "/es/model-manager/how-to-edit-a-deployed-model/"
video: CMAFDfxLQLc
start: 129.9
end: 298.6
moments:
- at: 129
  label: Lee la lista de predicciones
- at: 170
  label: Corrige columnas faltantes en el field map
- at: 200
  label: Desactiva un modelo o abre su historia
- at: 256
  label: Copia el ID de predicción
- at: 271
  label: Puntúa registros y límites diarios
questions:
- q: "¿Dónde encuentras el ID que necesitas para llamar a una predicción desde Apex o REST?"
  a: Abre los ajustes de la predicción en Model Manager. Ahí aparece el ID de la definición de predicción, y empieza con 1OR.
- q: Una predicción muestra un aviso de columnas faltantes. ¿Qué revisas primero?
  a: El field map. Puede que una columna del modelo no esté asignada, o que el campo de Salesforce asignado esté vacío o renombrado. Corrige la asignación en los ajustes en vez de implementar de nuevo.
- q: "¿Qué es un estado terminal?"
  a: La condición que dice que un registro está terminado, como Closed igual a true en una oportunidad. Solo los registros terminados tienen un resultado real para comparar con la predicción.
snippets:
- title: Pide una predicción por REST (POST .../smartdatadiscovery/predict)
  lang: json
  code: |
    {
      "predictionDefinition": "yourPredictionDefinitionId",
      "type": "RawData",
      "columnNames": ["Amount", "Region", "Lead_Source"],
      "rows": [["25000", "Germany", "Web"]]
    }
links:
- title: 'Trailhead: obtener predicciones con solicitudes REST'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
Haz clic en una predicción para ver sus modelos. Si tienes varios, el número muestra el orden en que se prueban.

Hay dos grupos de ajustes, y la gente suele confundirlos:

1. Los **ajustes del modelo** tienen el field map, el filtro de segmento y las variables accionables. Ve aquí cuando un aviso diga que falta una columna.
2. Los **ajustes de la predicción** tienen el objeto, el campo que recibe la puntuación y el estado terminal.

El menú junto a un modelo también permite desactivarlo o abrir la historia de la que salió. Ayuda cuando encuentras un modelo meses después y nadie recuerda cómo se hizo. Salesforce ahora casi siempre dice "modelo" donde el video dice "historia".

Los ajustes de la predicción también muestran el ID de predicción. Cópialo cuando un desarrollador quiera llamar a la predicción por la API.

También puedes puntuar registros desde aquí. Hay un límite cada 24 horas. Si un trabajo grande lo alcanza, la puntuación se pausa y sigue al día siguiente.
