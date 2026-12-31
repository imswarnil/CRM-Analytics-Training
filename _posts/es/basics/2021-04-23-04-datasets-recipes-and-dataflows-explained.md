---
title: Datasets, recetas, dataflows y sincronización
description: La sincronización copia los datos, las recetas y los dataflows los transforman y los datasets los guardan. Aprende por qué conviene empezar con recetas.
lang: es
section: basics
number: 4
slug: datasets-recipes-and-dataflows-explained
nav: Datasets y recetas
icon: database
permalink: "/es/basics/datasets-recipes-and-dataflows-explained/"
video: aPwndqsmaGk
start: 662.1
end: 793.0
moments:
- at: 662
  label: 'La capa de datos: guardar y preparar'
- at: 687
  label: La sincronización trae los datos
- at: 726
  label: Los dataflows y las recetas los preparan
- at: 769
  label: Los datasets los guardan
questions:
- q: "¿Cuál es la diferencia entre un dataflow y una receta?"
  a: Ambos preparan datos y crean datasets. Los dataflows son la herramienta anterior. Las recetas son visuales y muestran una vista previa de los datos en cada paso, así que úsalas para todo lo nuevo.
- q: "¿Qué es la sincronización de datos y para qué sirve?"
  a: Copia objetos de Salesforce y datos externos a CRM Analytics antes de ejecutar las recetas. Varias recetas pueden compartir la misma copia, y la sincronización incremental trae solo lo que cambió.
links:
- title: 'Trailhead: integración de datos para CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_beginning_the_data_journey
---
El producto tiene tres capas: datos, diseño e inteligencia. Esta parte cubre la capa de datos, en el orden en que se mueven los datos.

1. **La sincronización de datos** copia objetos y tablas externas a un área intermedia. Con los objetos de Salesforce puedes agregar filtros y usar la sincronización incremental, para cargar solo los cambios.
2. **Los dataflows y las recetas** unen las tablas sincronizadas, calculan campos nuevos y escriben el resultado.
3. **Los datasets** guardan ese resultado en un formato hecho para consultas rápidas sobre muchas filas. Cada gráfico que creas lee de uno.
4. **El monitor** muestra si cada uno de estos trabajos se ejecutó o falló.

Los dataflows llegaron primero. Su editor es difícil para quien empieza. Las recetas hacen un trabajo parecido en un lienzo visual, y Salesforce ha puesto ahí su esfuerzo. Aprende primero las recetas, y aprende a leer un dataflow, porque las orgs más antiguas todavía los usan.

Hay un punto que confunde a muchos: los datos sincronizados no son un dataset. No puedes crear un gráfico con ellos hasta que una receta o un dataflow los convierta en uno.
