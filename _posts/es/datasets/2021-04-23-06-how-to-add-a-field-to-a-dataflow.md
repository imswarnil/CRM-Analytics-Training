---
title: Agrega un campo que falta a un dataset creado por un dataflow
nav: Agrega un campo olvidado
description: "¿Olvidaste un campo en el dataset builder? Edita el nodo digest del dataflow, pasa el campo al nodo register y luego actualiza y ejecuta otra vez."
lang: es
section: datasets
number: 6
slug: how-to-add-a-field-to-a-dataflow
icon: circle-plus
permalink: "/es/datasets/how-to-add-a-field-to-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1309.0
end: 1442.2
moments:
- at: 1309
  label: Qué se ejecuta cuando lo creas
- at: 1369
  label: Agrega un campo olvidado
- at: 1385
  label: Pasa el campo y ejecuta otra vez
questions:
- q: Agregas un campo al nodo digest de un dataflow, pero falta en el dataset. ¿Por qué?
  a: O el cambio no pasó a los nodos siguientes, o el dataflow no se actualizó y ejecutó de nuevo. Un dataset cambia solo después de una ejecución correcta.
- q: Creas un dataset en el builder sobre un dataflow compartido. ¿Qué se ejecuta?
  a: El dataflow entero, no solo tus nodos nuevos. Puede tardar más de lo que esperas, así que quizá prefieras tu propio dataflow mientras pruebas.
---
El dataset builder no puede llevarte de vuelta a su pantalla de campos. Para agregar un campo más tarde, editas el dataflow en el que escribió.

1. Abre el dataflow y busca el nodo digest que lee el objeto, por ejemplo Account.
2. Abre **Select Fields**, marca el campo que falta y guarda.
3. Cuando pregunte si quieres propagar el campo, acepta. Así el campo llega hasta el nodo register del final.
4. Actualiza el dataflow.
5. Ejecútalo otra vez. El dataset cambia solo después de esta ejecución.

Para encontrar tus nodos, busca el nombre de tu nodo register y retrocede hasta sus nodos digest.

Recuerda que crear un dataset en el builder inicia el dataflow entero. Si es compartido, se ejecuta todo lo que contiene. Más adelante quizá quieras tu propio dataflow para desarrollar y probar.
