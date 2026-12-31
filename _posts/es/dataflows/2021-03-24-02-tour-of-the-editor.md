---
title: 'Editor de dataflows: un recorrido rápido'
description: Abre el editor de dataflows desde Data Manager, busca un nodo en un lienzo lleno y mira qué dataflows ya hay en tu org y quién los creó.
lang: es
section: dataflows
number: 2
slug: tour-of-the-editor
nav: Recorrido del editor
icon: scan-search
permalink: "/es/dataflows/tour-of-the-editor/"
video: fiVVRLc58Yw
start: 205.1
end: 423.4
moments:
- at: 205
  label: Encuentra tus dataflows en Data Manager
- at: 231
  label: Los botones de transformación
- at: 261
  label: Trabaja con más de un dataflow
- at: 301
  label: Los tres campos que agregaremos
- at: 392
  label: Busca un nodo en el lienzo
questions:
- q: Abres un dataflow con 150 nodos. ¿Cómo encuentras la parte que crea un dataset?
  a: Busca el nodo register por el nombre del dataset y sigue su origen hacia atrás, nodo por nodo. Así ves cada paso que alimenta el dataset.
- q: "¿Por qué una org tiene dataflows que nadie del equipo creó?"
  a: Cada org empieza con un dataflow predeterminado de Salesforce, y las apps hechas desde una plantilla, como Sales Analytics, traen los suyos.
links:
- title: 'Trailhead: extraer datos de Salesforce hacia CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Los dataflows viven en Data Manager, junto a las recetas. En la mayoría de las orgs verás tres tipos: el dataflow predeterminado de Salesforce, uno por cada app de plantilla instalada y los que hizo tu equipo. Con la sincronización activada puedes tener varios, y eliges a cuál pertenece un dataset nuevo.

Haz clic en un dataflow y obtienes un lienzo. Cada caja es un nodo que hace una cosa, y las flechas muestran el orden. Los botones de arriba agregan nodos nuevos.

Un dataflow real puede ser muy ancho. No arrastres de un lado a otro buscando. Escribe parte del nombre del nodo en el cuadro de búsqueda y el lienzo se mueve hasta él.

Los siguientes ejercicios agregan tres campos a un dataset de oportunidades:

1. Un nombre de etapa con un número delante, para que las etapas se ordenen como en ventas.
2. La antigüedad de cada oportunidad en días.
3. La fecha y hora de la ejecución, para que un dashboard muestre qué tan recientes son sus datos.
