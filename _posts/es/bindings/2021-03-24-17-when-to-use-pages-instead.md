---
title: Reemplaza un binding con dos páginas de dashboard
description: 'Logra el efecto de una agrupación dinámica sin JSON: dos páginas, un texto que parece seleccionado y un enlace. Hasta puede cambiar el tipo de gráfico.'
lang: es
section: bindings
number: 17
slug: when-to-use-pages-instead
nav: Usa páginas
icon: files
permalink: "/es/bindings/when-to-use-pages-instead/"
video: gGfPFYeHgh8
start: 845.9
end: 1085.3
moments:
- at: 845
  label: Por qué las páginas pueden ser más fáciles
- at: 880
  label: Construye la primera página
- at: 940
  label: Agrega el primer gráfico
- at: 975
  label: Construye la segunda página
- at: 1033
  label: Enlaza las páginas y prueba
- at: 1058
  label: "¿Páginas o binding?"
questions:
- q: Nombra algo que las páginas hacen y un binding de grupo no hace por ti.
  a: Cada página puede tener su tipo de gráfico y diseño. Con el binding cambias los campos de un gráfico.
- q: "¿Cuándo sigue siendo mejor un binding que las páginas?"
  a: Cuando hay muchas combinaciones de agrupación y medida. Tendrías que crear y mantener una página para cada una.
---
Dos páginas pueden parecer un toggle, y nadie tiene que editar JSON.

1. En la primera página, agrega un texto "Type" con fondo gris, para que parezca seleccionado.
2. A su lado, agrega un widget de enlace con el texto "Industry".
3. Agrega un gráfico agrupado por tipo de cuenta.
4. Crea la segunda página al revés: "Industry" es el texto, "Type" el enlace y el gráfico se agrupa por industria.
5. Enlaza cada widget de enlace con la otra página.

Cuando la gente hace clic, la página cambia y se siente como un interruptor. Como cada página tiene su gráfico, una puede ser una dona y la otra un gráfico de barras.

El precio es trabajo doble. Si cambias un color o un título, cámbialo en ambas páginas.

Para dos o tres vistas, usa páginas. Para muchas combinaciones de agrupación y medida, el binding es más fácil de mantener, aunque tarde más en crearse.
