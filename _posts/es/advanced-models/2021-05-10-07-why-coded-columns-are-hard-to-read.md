---
title: Por qué las columnas en código complican Einstein Discovery
nav: Evita los códigos
description: Códigos como CP o PSEC hacen ilegibles los insights, y un código junto a su etiqueta cuenta lo mismo dos veces. Aprende qué revisar antes de entrenar.
lang: es
section: advanced-models
number: 7
slug: why-coded-columns-are-hard-to-read
icon: tags
permalink: "/es/advanced-models/why-coded-columns-are-hard-to-read/"
video: OIrIw3kVJ9c
start: 887.6
end: 1010.3
moments:
- at: 887
  label: Demasiadas barras para leer
- at: 911
  label: Un insight que nadie entiende
- at: 937
  label: VCode explica 0.6%
- at: 966
  label: Vertical también explica 0.6%
questions:
- q: Un dataset tiene código de industria y nombre de industria. ¿Cuál conservas?
  a: El nombre. Los dos llevan la misma información, pero solo el nombre tiene sentido para quienes leen los insights.
- q: "¿Cómo manejas una columna de texto con cientos de valores?"
  a: Agrupa los valores raros en Other, o usa un nivel superior como país en vez de ciudad. Deja la columna fuera si en realidad es un ID.
links:
- title: 'Trailhead: crear un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
La historia ahora habla de VCode. Un insight dice que cierto código rinde peor en marzo. Quizá puedas adivinar qué significa el código, pero la mayoría de los lectores no, y no actuarán sobre algo que no entienden.

Más abajo, VCode explica 0.6% de la variación. Un poco después, vertical también explica 0.6%. Los valores coinciden además: CP es productos de consumo, PSEC es sector público. El dataset tiene un código y su etiqueta, o sea, el mismo dato dos veces.

Es un patrón que puedes aprender a ver. Cuando dos insights cercanos tienen el mismo porcentaje, compara las columnas que hay detrás.

Antes de entrenar un modelo:

- reemplaza los códigos por etiquetas en la receta
- conserva una columna por cada dato
- agrupa los valores que aparecen pocas veces

El último punto además mantiene legibles los gráficos. Con casi cien barras, apenas puedes apuntar con el mouse a la correcta.
