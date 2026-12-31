---
title: Crea un dataset de actividades con append
description: Salesforce guarda las actividades en dos objetos, Task y Event. Lee ambos, dales los mismos campos y únelos con append en un dataset de actividades.
lang: es
section: dataflows
number: 10
slug: how-to-combine-tasks-and-events
nav: Une tareas y eventos
icon: list-plus
permalink: "/es/dataflows/how-to-combine-tasks-and-events/"
video: RMf50gmKnng
start: 427.1
end: 578.9
moments:
- at: 427
  label: Por qué las actividades necesitan dos objetos
- at: 457
  label: Usa la app de ventas como ejemplo
- at: 484
  label: Encuentra los nodos de eventos
- at: 512
  label: Las tareas y luego append
- at: 546
  label: Los cinco nodos que necesitas
questions:
- q: "¿Cómo creas un dataset con todas las actividades de Salesforce?"
  a: Lee Task y Event con dos nodos digest, agrega campos equivalentes a cada uno, únelos con append y registra el resultado. Agrega un campo de tipo para seguir distinguiéndolos.
- q: Dos orígenes tienen columnas distintas. ¿Qué haces antes de unirlos con append?
  a: Da a ambos los mismos nombres y tipos de campo, y llena los que falten con un valor fijo. En un dataflow también puedes permitir un esquema disjunto, que deja vacíos los valores que faltan.
snippets:
- title: Une dos orígenes con append
  lang: json
  code: |
    {
      "Append_Activities": {
        "action": "append",
        "parameters": {
          "sources": ["Add_Fields_To_Task", "Add_Fields_To_Event"]
        }
      }
    }
links:
- title: 'Salesforce Ben: resumen de las transformaciones de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
"Muéstrame todas las actividades" es uno de los pedidos más comunes, y no hay un único objeto Activity que leer. Las llamadas y los pendientes están en Task. Las reuniones están en Event. Tienes que juntarlos.

Se necesitan cinco nodos:

1. Leer Event.
2. Leer Task.
3. Agregar campos a Event.
4. Agregar campos a Task.
5. Unir los dos con append.

Los pasos 3 y 4 son el trabajo de verdad. Ambos lados deben tener las mismas columnas con los mismos nombres. Agrega un campo que diga "Task" o "Event", o no podrás separarlos después. Después del append puedes buscar el propietario, o unir el resultado con cuentas y oportunidades.

No tienes que inventarlo. Crea la app Sales Analytics desde su plantilla, abre su dataflow y busca "event". Los nodos están ahí con todos sus campos, y puedes copiarlos desde la vista JSON. Vale la pena aunque nadie use la app.
