---
title: Agrega un mapa de estados de EE. UU. a un dashboard
nav: Mapa de estados
description: Crea la consulta y el gráfico de una vez, cambia de barras a mapa, cambia World Countries por US States y activa el auto zoom para los clics.
lang: es
section: dashboards
number: 7
slug: how-to-add-a-us-state-map
icon: map-pinned
permalink: "/es/dashboards/how-to-add-a-us-state-map/"
video: pBkGxhKw5p4
start: 1150.0
end: 1318.2
moments:
- at: 1150
  label: La forma habitual de agregar un gráfico
- at: 1184
  label: Dos pasos en un clic
- at: 1196
  label: Suma del monto por estado de facturación
- at: 1224
  label: Encuentra el gráfico de mapa
- at: 1250
  label: Cambia el mapa a estados de EE. UU.
- at: 1291
  label: Tema, fondo y leyenda
questions:
- q: Eliges un gráfico de mapa para estados de EE. UU. y queda vacío. ¿Qué revisas?
  a: El tipo de mapa. Empieza con países del mundo, así que ponlo en estados de EE. UU. Luego revisa los valores del campo de estado.
- q: "¿Cuál es la forma rápida de agregar un gráfico nuevo a un dashboard?"
  a: Arrastra un widget de gráfico al lienzo y haz clic en el botón del centro. Ahí creas la consulta, y queda conectada al widget al presionar Done.
---
La mayoría de las veces no crearás primero la consulta. Arrastra un widget de gráfico al lienzo y haz clic en el botón del medio. Se abre el editor de consultas.

Para un mapa de montos por estado:

1. Llama a la consulta "Amount by state".
2. Usa la suma del monto, agrupada por estado de facturación.
3. Abre la lista de gráficos. Puede que las sugerencias ya ofrezcan un mapa, porque los valores parecen estados. Si no, baja hasta la sección de mapas.
4. Abre las opciones de formato y busca los ajustes del mapa. Cambia el tipo de países del mundo a **US states**.
5. Activa **Auto Zoom** y presiona Done.

Luego da estilo al widget como a los otros: un título, el tema oscuro con fondo oscuro y sin leyenda.

El paso 4 es el que la gente olvida. El mapa mundial es el predeterminado, así que los estados no encuentran lugar y el mapa parece roto aunque la consulta esté bien.
