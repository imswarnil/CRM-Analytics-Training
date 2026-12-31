---
title: Haz que una imagen de un dashboard se pueda clicar
nav: Imagen clicable
description: Un enlace invisible sobre una imagen funciona como botón. Créalo con el fondo de un contenedor y comprueba que la selección llegue al destino.
lang: es
section: dashboards
number: 19
slug: how-to-make-an-image-clickable
icon: image-play
permalink: "/es/dashboards/how-to-make-an-image-clickable/"
video: 947dd51bXE4
start: 1417.9
end: 1584.2
moments:
- at: 1417
  label: Una imagen que funciona como enlace
- at: 1430
  label: Pon la imagen en un contenedor
- at: 1442
  label: Coloca un enlace encima
- at: 1468
  label: Haz invisible el enlace
- at: 1496
  label: Pruébalo en la vista previa
- at: 1549
  label: Comprueba que llegue el filtro
- at: 1562
  label: Vuelve a la vista inicial
questions:
- q: "¿Por qué poner la imagen en un contenedor y no en un widget de imagen?"
  a: Normalmente los widgets no pueden superponerse en el lienzo. Un contenedor puede tener una imagen de fondo y además otro widget dentro, aquí el enlace.
- q: Un widget de enlace no abre nada. ¿Qué revisas primero?
  a: Si de verdad hay un dashboard de destino elegido. El tipo puede estar en dashboard guardado y el dashboard seguir vacío.
- q: "¿Cómo borra un usuario todas las selecciones de una vez?"
  a: Con el botón Return to Initial View. Restablece selecciones y filtros al estado en que se guardó el dashboard.
links:
- title: 'Trailhead: haz interactivos los widgets del dashboard'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Quieres un logo que abra otro dashboard. El truco es una imagen con un enlace invisible encima.

1. Agrega un contenedor y pon la imagen como su fondo. Ajústala a la altura.
2. Pon un widget de enlace dentro del contenedor y hazlo tan grande como la imagen.
3. Elige el dashboard de destino en el enlace.
4. Pon el color de fondo del enlace en personalizado y lleva la transparencia hasta el final.
5. Haz lo mismo con su color de texto.

En la vista previa ves solo la imagen, pero un clic abre el dashboard.

Prueba cada enlace. En el video uno no hace nada al principio, porque no se había elegido ningún dashboard de destino. Una vez corregido, la oportunidad elegida sigue seleccionada en el segundo dashboard.

Para borrar tus clics y empezar de nuevo, usa **Return to Initial View**.

Un enlace invisible tiene un punto débil: nadie sabe que está ahí. Úsalo donde la gente espera un clic, como un logo o un ícono.
