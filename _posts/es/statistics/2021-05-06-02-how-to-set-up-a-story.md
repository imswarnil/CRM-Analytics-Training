---
title: 'Configura una historia: objetivo, fechas y categorías'
nav: Ajustes de historia
description: Elige qué maximizar, escoge la agrupación de fechas, deja fuera un período y decide qué pasa con las categorías raras antes de crear una historia.
lang: es
section: statistics
number: 2
slug: how-to-set-up-a-story
icon: sliders-horizontal
permalink: "/es/statistics/how-to-set-up-a-story/"
video: HqbInfF2-18
start: 128.1
end: 355.3
moments:
- at: 128
  label: El ejemplo de ventas minoristas
- at: 173
  label: Crea la historia y define el objetivo
- at: 219
  label: Elige cómo agrupar las fechas
- at: 274
  label: Deja fuera parte del año
- at: 301
  label: Valores raros y el grupo Other
- at: 338
  label: Orden de las barras
questions:
- q: "¿Cuándo usas mes del año en lugar de mes?"
  a: Cuando tienes varios años y quieres probar temporadas. Mes del año junta todos los noviembres, mientras mes separa noviembre de 2017 y de 2018.
- q: "¿Cuántos valores distintos puede tener una columna de texto en una historia?"
  a: El límite es 100 categorías por columna. Pon los valores raros en Other, o usa un nivel más alto, para no pasarlo.
links:
- title: 'Trailhead: crear un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
El ejemplo tiene un año de ventas diarias por ciudad, producto, promoción y descuento. El objetivo es maximizar la cantidad diaria.

1. En Analytics Studio, abre el menú del dataset y crea una historia.
2. Elige la columna y la dirección, aquí maximizar.
3. Ponle un nombre claro. Harás varias versiones, y "Story 3" no te dice nada después.

Luego mira las columnas.

**Las fechas** se agrupan por mes al principio. Por día da 365 valores, más que el límite de 100. Por año da una sola barra aquí. Con varios años de datos, prueba mes del año o día de la semana para buscar temporadas.

También puedes definir una fecha de inicio y fin. Así no necesitas crear un segundo dataset solo para dejar fuera diciembre.

**Las columnas de texto** listan sus valores con la cantidad de filas. Desmarca los que no quieres y elige qué pasa con ellos: juntarlos en Other o quitar las filas. Son decisiones distintas. Quitar filas cambia todos los promedios de la historia.

Hoy el botón dice Create Model, pero las opciones son parecidas.
