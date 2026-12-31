---
title: Encuentra consultas lentas con Dashboard Inspector
description: Abre Dashboard Inspector para ver cuánto tarda cada consulta y hallar la más lenta. Prepara también archivos grandes y claves, y prueba con volumen real.
lang: es
section: performance
number: 3
slug: how-to-find-slow-queries
nav: Dashboard Inspector
icon: scan-search
permalink: "/es/performance/how-to-find-slow-queries/"
video: 7GnANeEAS60
start: 270.6
end: 366.2
moments:
- at: 270
  label: Ordena los archivos grandes antes de subirlos
- at: 287
  label: Reemplaza las claves compuestas
- at: 305
  label: Prueba con un dataset grande
- at: 319
  label: Abre Dashboard Inspector
- at: 337
  label: Encuentra la consulta más lenta
questions:
- q: "¿Qué te muestra Dashboard Inspector?"
  a: Las consultas que corrieron en el dashboard y el tiempo de cada una. Te ayuda a decidir cuál corregir primero.
- q: "¿Cómo unes dos datasets que coinciden en dos campos?"
  a: Puedes usar ambos campos como claves, pero con muchos datos es mejor combinarlos en un campo de texto en cada lado y unir por él.
snippets:
- title: Una clave a partir de dos campos
  lang: saql
  code: '''AccountId'' + "-" + ''ProductCode''

    '
---
No adivines qué gráfico es lento. Dashboard Inspector te lo dice.

1. Abre el dashboard en el modo de vista.
2. Abre el menú y elige Dashboard Inspector.
3. Mira la lista de consultas y el tiempo de cada una.
4. Empieza por el número más grande. Simplifica esa consulta o pasa su trabajo a la receta.
5. Recarga y compara.

Corrige una consulta a la vez, o no sabrás qué cambio ayudó. Si el dashboard tiene páginas, revisa cada una, porque solo ves la que está abierta. Hoy el inspector también tiene una revisión de rendimiento que enumera consejos.

Tres consejos más para datos grandes:

- **Archivos grandes:** ordena las filas por los campos que más se filtran, como región, país o fecha, antes de subirlos.
- **Uniones por varios campos:** crea un campo clave en ambos lados y une por él.
- **Prueba pronto con muchas filas.** Si la primera prueba grande es en producción, los que encuentran el problema son tus usuarios.
