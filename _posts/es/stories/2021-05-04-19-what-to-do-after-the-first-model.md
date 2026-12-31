---
title: 'Después del primer modelo: actualizar, código R y modelos'
nav: Actualiza y exporta
description: Qué pasa cuando cambia el dataset, cómo llevar el código del modelo a R y cómo los científicos de datos traen su propio modelo a Salesforce.
lang: es
section: stories
number: 19
slug: what-to-do-after-the-first-model
icon: refresh-cw
permalink: "/es/stories/what-to-do-after-the-first-model/"
video: N1Z7GYS16Ug
start: 2075.5
end: 2204.0
moments:
- at: 2075
  label: El dataset cambió
- at: 2115
  label: Practica con datos que conoces
- at: 2141
  label: Los modelos de sí o no son más difíciles
- at: 2157
  label: Copia el código R
- at: 2170
  label: Trae tu propio modelo
questions:
- q: "¿Puedes usar en Salesforce un modelo entrenado en Python?"
  a: Sí. Un modelo creado con una herramienta admitida, como TensorFlow o scikit-learn, se puede cargar en Model Manager e implementar. Revisa primero las versiones admitidas.
- q: El dataset recibe filas nuevas cada día. ¿El modelo aprende solo de ellas?
  a: No solo porque cambió el dataset. El modelo conserva lo aprendido hasta que se entrena otra vez, por ti o por una actualización programada en Model Manager.
links:
- title: 'Trailhead: implementar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Un modelo es una foto de los datos el día en que lo entrenaste. Cuando lo abres una semana después, un mensaje puede decirte que el dataset cambió. Actualízalo y compara las métricas como con cualquier versión nueva.

En un modelo implementado también puedes configurar actualizaciones automáticas en Model Manager.

Dos opciones sirven si trabajas con científicos de datos:

- **Copiar el código del modelo.** La pantalla del video ofrece código R. Un colega puede ejecutarlo en otro lugar y comprobar el resultado.
- **Usar su modelo.** En 2021 esto era una beta. Hoy puedes cargar un modelo creado con TensorFlow o scikit-learn e implementarlo como uno tuyo.

El mejor paso siguiente es practicar. Toma un dataset de tu propio trabajo y dedica la mayor parte del tiempo a los gráficos que explican por qué un grupo es mejor o peor. Si tu resultado es sí o no, planea tiempo extra, porque además debes elegir un umbral.
