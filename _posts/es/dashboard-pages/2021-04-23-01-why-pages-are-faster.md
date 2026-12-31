---
title: Por qué las páginas de dashboard cargan más rápido
nav: Por qué usar páginas
description: Las páginas dividen un dashboard para que solo corran las consultas de la página abierta. Mira cuándo usarlas y el límite de 20 páginas.
lang: es
section: dashboard-pages
number: 1
slug: why-pages-are-faster
icon: gauge
permalink: "/es/dashboard-pages/why-pages-are-faster/"
video: eBN3EyA-wN8
start: 4.3
end: 97.1
moments:
- at: 4
  label: Las consultas corren página por página
- at: 44
  label: Mostrar y ocultar widgets
- at: 56
  label: El límite de 20 páginas
questions:
- q: Un dashboard con 40 consultas abre lento. ¿Cómo ayudan las páginas?
  a: Pasa a otras páginas los widgets que no se necesitan al principio. Al abrir solo corren las consultas de la página visible, así que la primera página tiene menos que esperar.
- q: "¿Qué puedes hacer con las páginas además de dividir un dashboard largo?"
  a: Puedes simular mostrar y ocultar. Dos páginas con el mismo diseño, una con una tabla y otra sin ella, parecen un solo dashboard que abre y cierra la tabla.
---
Una página de dashboard funciona como una pestaña dentro de un dashboard. Hay dos buenas razones para usar páginas.

**Velocidad.** Cada gráfico, tabla y número tiene una consulta detrás. Con 40 consultas en una página, todas empiezan cuando se abre el dashboard. Pon 15 en la primera página y 25 en la segunda, y quien abra el dashboard solo espera las primeras 15.

**Mostrar y ocultar.** Las páginas también pueden actuar como dos estados de la misma pantalla. Una tiene la tabla de detalle, la otra no, y un botón pasa de una a otra. Para el usuario parece un solo dashboard que cambia.

Un dashboard puede tener hasta 20 páginas. Es un límite, no una meta. Si necesitas muchas más, el contenido probablemente responde varias preguntas distintas y debería ser varios dashboards enlazados.

Pon en la primera página lo que la gente necesita cada día. Los detalles pueden esperar en una página que se abre solo cuando alguien los pide.
