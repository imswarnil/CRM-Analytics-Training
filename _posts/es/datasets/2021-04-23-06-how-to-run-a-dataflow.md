---
title: Ejecuta un dataflow y corrige una primera ejecución fallida
nav: Ejecuta y corrige
description: Sigue el trabajo del dataflow en Data Manager, agrega un campo olvidado y corrige el error de la primera vez cuando los objetos sincronizados están vacíos.
lang: es
section: datasets
number: 6
slug: how-to-run-a-dataflow
icon: circle-play
permalink: "/es/datasets/how-to-run-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1309
end: 1697
moments:
- at: 1309
  label: Qué se ejecuta cuando lo creas
- at: 1369
  label: Agrega un campo olvidado
- at: 1435
  label: Observa el trabajo
- at: 1474
  label: Corrige el error de la primera vez
- at: 1584
  label: Encuentra el dataset nuevo
- at: 1671
  label: Qué trabajo corre primero
questions:
- q: Un dataflow falla porque un objeto no se ha sincronizado. ¿Qué haces?
  a: Ejecuta la sincronización de ese objeto desde la conexión en Data Manager, espera a que termine y vuelve a iniciar el dataflow.
- q: Agregas un campo al nodo digest de un dataflow, pero falta en el dataset. ¿Por qué?
  a: O el cambio no pasó a los nodos siguientes, o el dataflow no se actualizó y ejecutó de nuevo. Un dataset cambia solo después de una ejecución correcta.
- q: "¿En qué orden debes programar los trabajos?"
  a: Primero la sincronización, luego las recetas o dataflows que crean los datasets base y después los que combinan esos datasets.
---
Crear un dataset en el builder inicia su dataflow. Corre el dataflow entero, no solo tu parte, así que uno compartido puede tardar más de lo que esperas.

**¿Olvidaste un campo?** Abre el dataflow y busca el nodo que lee el objeto. Agrega el campo, guarda y acepta cuando ofrezca pasarlo a los nodos siguientes. Luego actualiza el dataflow y ejecútalo otra vez. Saltarse esa última ejecución es la razón de muchos campos "perdidos".

**¿Falló la primera ejecución?** En una org de práctica nueva, el dataflow puede pedir objetos que nunca se sincronizaron. Ve a la conexión en Data Manager, abre su menú y ejecuta la sincronización a mano. (El video llama a esta área Connect.) Luego vuelve a iniciar el dataflow.

Sigue ambos trabajos en el monitor. Cuando terminen bien, recarga Analytics Studio y aparece el dataset.

Cuando programes todo esto, piensa en orden: sincronización, luego datasets base y después todo lo que se construye sobre ellos. Un trabajo que empieza demasiado pronto trabaja con las filas de ayer.
