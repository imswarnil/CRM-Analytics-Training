---
title: Ejecuta un dataflow y corrige una primera ejecución fallida
nav: Ejecuta y corrige
description: Sigue el trabajo del dataflow en Data Manager, corrige el error de la primera vez cuando los objetos sincronizados están vacíos y programa en orden.
lang: es
section: datasets
number: 7
slug: how-to-run-a-dataflow
icon: circle-play
permalink: "/es/datasets/how-to-run-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1442.1
end: 1697.5
moments:
- at: 1442
  label: Observa el trabajo
- at: 1474
  label: Corrige el error de la primera vez
- at: 1589
  label: Encuentra el dataset nuevo
- at: 1671
  label: Qué trabajo corre primero
questions:
- q: Un dataflow falla porque un objeto no se ha sincronizado. ¿Qué haces?
  a: Ejecuta la sincronización de ese objeto desde la conexión en Data Manager, espera a que termine y vuelve a iniciar el dataflow.
- q: "¿En qué orden deberías programar los trabajos?"
  a: Primero la sincronización, luego las recetas o dataflows que crean los datasets base y después los que combinan esos datasets.
---
Después de crear un dataset en el builder, un trabajo de dataflow lo construye. Sigue ese trabajo en el monitor de Data Manager.

**¿Falló la primera ejecución?** En una org de práctica nueva, el dataflow predeterminado puede pedir objetos que nunca se sincronizaron. Ve a la conexión en Data Manager, abre su menú y ejecuta la sincronización a mano. (El video llama a esta área Connect.) Luego vuelve a iniciar el dataflow.

Cuando termine bien, vuelve a Analytics Studio, recarga la página o busca el nombre, y aparece el dataset.

El dataset builder es un buen comienzo mientras eres nuevo en el producto. Te muestra cómo se relacionan los objetos, y el objeto que eliges primero depende de qué trata el dataset.

Cuando programes todo esto, piensa en orden: sincronización, luego datasets base y después todo lo que se construye sobre ellos. Un trabajo que empieza demasiado pronto trabaja con las filas de ayer.
