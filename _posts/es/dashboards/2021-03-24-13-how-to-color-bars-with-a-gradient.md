---
title: Degradado de color en un gráfico de barras con formato condicional
nav: Barras con degradado
description: Crea un gráfico de monto por industria, adáptalo a un dashboard oscuro, quita la leyenda y colorea las barras de claro a intenso con un degradado.
lang: es
section: dashboards
number: 13
slug: how-to-color-bars-with-a-gradient
icon: palette
permalink: "/es/dashboards/how-to-color-bars-with-a-gradient/"
video: 947dd51bXE4
start: 565.5
end: 668.0
moments:
- at: 565
  label: Monto por industria
- at: 592
  label: Agrega el gráfico y su consulta
- at: 626
  label: Tema oscuro y sin leyenda
- at: 646
  label: Colorea las barras con un degradado
questions:
- q: "¿Cuándo usas un degradado y cuándo usas rangos?"
  a: Un degradado muestra más o menos de un valor sin juzgarlo. Los rangos son para límites fijos, como bajo la meta y en la meta.
- q: "¿Cómo agregas un gráfico sin crear antes la consulta?"
  a: Arrastra un widget de gráfico al lienzo y haz clic en el botón de gráfico del centro. Ahí construyes la consulta, y queda conectada al widget.
---
Un degradado colorea cada barra según su valor. Cuanto mayor el monto, más fuerte el color. No defines ningún límite.

1. Arrastra un widget de gráfico al lienzo y haz clic en el botón de gráfico del centro.
2. Agrupa por industria y toma la suma del monto. Ordena las barras y elige Done.
3. Ponle un título al widget, como "Amount by Industry".
4. Elige un tema oscuro y un fondo oscuro, para que el gráfico encaje en un dashboard oscuro.
5. Oculta la leyenda. El título ya dice lo que muestran las barras.
6. Abre **Conditional Formatting**, aplícalo a la suma del monto y elige degradado, no rangos.
7. Guarda y revísalo en la vista previa.

Un degradado solo dice más o menos. No dice bueno o malo. Si hay una meta, usa rangos con etiquetas.
