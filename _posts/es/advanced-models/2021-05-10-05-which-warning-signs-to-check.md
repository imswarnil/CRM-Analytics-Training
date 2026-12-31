---
title: Dos señales de alerta al agregar columnas a una historia
nav: Señales de alerta
description: Un tiempo de ejecución mucho mayor y efectos que cambian de signo indican un problema con las columnas nuevas. Aprende qué comparar entre dos historias.
lang: es
section: advanced-models
number: 5
slug: which-warning-signs-to-check
icon: bell-ring
permalink: "/es/advanced-models/which-warning-signs-to-check/"
video: OIrIw3kVJ9c
start: 622.7
end: 716.2
moments:
- at: 622
  label: La ejecución tarda mucho más
- at: 661
  label: El primer insight es el mismo
- at: 674
  label: Germany pasa de positivo a negativo
- at: 699
  label: Cuándo un cambio es normal
questions:
- q: Un coeficiente cambia de signo al agregar una columna. ¿Qué sugiere?
  a: La columna nueva probablemente comparte información con la vieja, así que el modelo repartió el efecto entre las dos. Revisa qué tan relacionadas están antes de confiar en cualquier número.
- q: "¿Por qué una historia con tres columnas más mira mucho más que tres cosas nuevas?"
  a: También prueba pares. Cada columna nueva se combina con cada una de las otras, así que la cantidad de efectos posibles crece rápido.
---
La segunda historia tiene solo tres columnas más, pero tarda mucho más en terminar. Es la primera señal.

Se espera un poco más de tiempo. Einstein Discovery también prueba cada columna nueva junto con cada una de las viejas, lo que agrega muchas combinaciones. Un salto muy grande tras un cambio pequeño es distinto, y significa que debes leer la historia con cuidado.

La segunda señal está en los números. La región sigue siendo el primer insight con el mismo 2.1%, así que las columnas nuevas no son más fuertes que lo que ya tenías. Pero el efecto de Germany sola antes era de +2 más o menos, y ahora es de -3.6.

Los efectos pueden moverse cuando una columna mejor explica lo mismo. Un movimiento pequeño está bien. Un cambio de positivo a negativo no se puede pasar por alto.

Aquí ayuda un hábito simple: deja la historia vieja abierta junto a la nueva. Compara el tiempo de ejecución, el orden de los insights y dos o tres efectos que ya conoces. Luego busca la causa.
