---
title: Crea una receta a partir de objetos de Salesforce
nav: Empieza una receta
description: Empieza una receta, elige Opportunity, Account y User como entradas y selecciona solo los campos necesarios para que el dataset sea fácil de usar.
lang: es
section: datasets
number: 8
slug: how-to-create-a-recipe
icon: chef-hat
permalink: "/es/datasets/how-to-create-a-recipe/"
video: "-0mp2mUjyVI"
start: 1697.9
end: 1884.1
moments:
- at: 1697
  label: El mismo dataset, de otra forma
- at: 1740
  label: Abre una receta nueva
- at: 1785
  label: Objetos sincronizados y datasets
- at: 1826
  label: Selecciona campos
- at: 1855
  label: Las entradas aún no están conectadas
questions:
- q: "¿Qué puedes usar como entrada de una receta?"
  a: Objetos de Salesforce sincronizados, tablas sincronizadas de otras conexiones y datasets que ya existen, incluidos los de un CSV. Una receta puede mezclarlos.
- q: "¿Por qué no traer todos los campos a una receta?"
  a: Los datasets anchos cuestan más de explorar, tardan más en procesarse y pueden tener campos que la gente no debe ver. Puedes agregar un campo después, cuando alguien lo necesite.
links:
- title: 'Trailhead: preparación de datos y recetas'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Ahora crea el mismo dataset de oportunidades con una receta.

1. En Data Manager, abre la lista de recetas y crea una nueva. Elegir crear un dataset desde datos existentes en Analytics Studio te lleva al mismo lugar.
2. Agrega datos de entrada. La lista mezcla objetos sincronizados con datasets, así que mira el tipo o el origen de cada elemento antes de marcarlo.
3. Selecciona Opportunity, Account y User.
4. Elige los campos de cada objeto y continúa.

Puedes tomar todos los campos con un clic, algo que el dataset builder no ofrece. Está bien para una prueba rápida. Para trabajo real, elige. Un objeto con 300 campos da un dataset que nadie quiere recorrer.

Después de este paso ves tres nodos separados en el lienzo. Nada los une. En una receta, conectarlos es tu trabajo, y eso también te da más control.

Si un objeto no está en la lista, todavía no se ha sincronizado. Agrégalo primero a la conexión.
