---
title: "Recorrido por Data Manager"
description: "Mira dónde están los trabajos, dataflows, recetas, datasets y datos conectados en Data Manager, y cómo agregar un objeto de Salesforce o una conexión externa."
lang: es
section: crm-analytics-basics
number: 8
slug: data-manager
nav: "Tour de Data Manager"
icon: server-cog
permalink: /es/crm-analytics-basics/data-manager/
video: "aPwndqsmaGk"
start: 1166
end: 1362
moments:
  - at: 1182
    label: "Trabajos, dataflows y recetas"
  - at: 1243
    label: "Datos conectados"
  - at: 1286
    label: "Agrega una conexión"
questions:
  - q: "Un dataset no se actualizó esta mañana. ¿Dónde miras primero?"
    a: "Abre el monitor de trabajos en Data Manager. Busca la sincronización, la receta o el dataflow que falló, lee el error, corrige la causa y ejecútalo de nuevo."
  - q: "¿Cómo agregas un campo nuevo de Salesforce a un dataset?"
    a: "Comprueba que el usuario de integración pueda leer el campo. Agrégalo al objeto sincronizado, ejecuta la sincronización, luego agrega el campo en la receta y ejecútala."
---
Data Manager es el lugar de trabajo de la capa de datos. Puedes abrirlo desde Analytics Studio. Las áreas principales son:

- **Trabajos**: qué se ejecutó, qué está en curso y qué falló.
- **Dataflows y recetas**: las instrucciones que crean los datasets.
- **Datasets**: todos los de la org, los haya creado una persona o una app.
- **Datos conectados**: los objetos y las tablas que trajo la sincronización.
- **Conexiones**: de dónde vienen los datos y a dónde se pueden enviar.

Para traer más datos de Salesforce, abre la conexión local, elige el objeto y luego los campos en la pantalla siguiente. También puedes empezar en una receta y agregar objetos ahí.

Para agregar una fuente externa, crea una conexión nueva y elige un conector. Casi todos llegan a sistemas en la nube. Para una base de datos dentro de tu red, usa una herramienta como MuleSoft u otro producto ETL que envíe los datos. Los datos enviados así pueden llegar directamente como un dataset, así que no esperes encontrarlos en los datos conectados.
