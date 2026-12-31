---
title: Agrega un enlace de video de ayuda a un widget
description: Usa el onboarding de un widget para agregar un enlace de ayuda o un video de YouTube. Se abre desde Learn en el menú. Usa la dirección de inserción.
lang: es
section: share-dashboards
number: 9
slug: how-to-add-a-help-video
nav: Enlaces de ayuda
icon: graduation-cap
permalink: "/es/share-dashboards/how-to-add-a-help-video/"
video: O3VOuWrCsIY
start: 1225.9
end: 1416.2
moments:
- at: 1225
  label: Ayuda dentro del dashboard
- at: 1263
  label: Agrega un título y una dirección
- at: 1287
  label: Qué ve el usuario
- at: 1324
  label: Por qué falla un enlace normal de YouTube
- at: 1366
  label: Copia la dirección de inserción
questions:
- q: Los usuarios preguntan todo el tiempo cómo se calcula un número. ¿Cómo lo explicas dentro del dashboard?
  a: Agrega en el onboarding del widget un enlace de ayuda que abra un video o página breve sobre el cálculo. Queda junto al número, así nadie tiene que buscar un documento.
- q: Un enlace de YouTube en un dashboard muestra un marco vacío. ¿Por qué?
  a: La página normal de reproducción no permite mostrarse dentro de otro sitio. Usa la dirección de inserción desde Share y luego Embed.
snippets:
- title: Dirección de YouTube que funciona en un widget
  lang: text
  code: |
    Does not work: https://www.youtube.com/watch?v=VIDEO_ID
    Works:         https://www.youtube.com/embed/VIDEO_ID
---
Los usuarios nuevos a menudo no saben qué significa un gráfico o cómo se calcula su número. Puedes unir la respuesta al propio widget.

1. Edita el dashboard y selecciona el widget.
2. En las propiedades del widget, abre **Onboarding**.
3. Escribe un título, por ejemplo How we count open deals.
4. Pega la dirección de un video o de una página de ayuda y guarda.

En el modo de vista, el menú del widget ahora tiene **Learn**. Lista las ayudas del dashboard, y un clic abre el video.

Algo les falla a casi todos: la dirección normal de YouTube no funciona aquí. Necesitas la dirección de inserción. En YouTube, presiona **Share**, luego **Embed**, y copia solo la dirección entre comillas después de `src`. No pegues todo el bloque de código.

Haz cada video corto y sobre un solo gráfico. Te ahorra responder muchas veces la misma pregunta.
