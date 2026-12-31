---
title: Agrega un filtro global a un dashboard
nav: Panel de filtro global
description: Agrega un panel de filtro global, elige sus campos, bloquea un valor para quienes ven y dale estilo. Mira también por qué filtrar pronto acelera gráficos.
lang: es
section: dashboards
number: 4
slug: how-to-add-a-global-filter
icon: funnel
permalink: "/es/dashboards/how-to-add-a-global-filter/"
video: pBkGxhKw5p4
start: 583.5
end: 830.5
moments:
- at: 583
  label: Qué hace un filtro global
- at: 597
  label: 20 millones de filas o 5 millones
- at: 645
  label: Agrega el panel y sus campos
- at: 701
  label: Bloquea un filtro
- at: 729
  label: Quita el panel, deja el filtro
- at: 760
  label: Haz que el panel combine con la página
questions:
- q: "¿Cuál es la diferencia entre un filtro global y un widget de lista?"
  a: Un filtro global aplica la misma condición a muchas consultas, pero no dispara un binding de selección. Un widget de lista tiene su propia consulta, y su selección puede filtrar otros widgets o alimentar un binding.
- q: "¿Cómo puede un filtro global ayudar al rendimiento?"
  a: Reduce las filas que cada consulta debe leer. Con diez gráficos sobre un dataset grande, ese ahorro cuenta diez veces.
- q: "¿Un filtro bloqueado es una forma de proteger datos?"
  a: No. Solo fija lo que muestra este dashboard. Para controlar qué filas puede ver un usuario, usa la seguridad a nivel de fila en el dataset.
links:
- title: 'Trailhead: agrega selectores que filtran el dashboard'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
Un filtro global aplica una condición a muchos gráficos a la vez. También ahorra trabajo: si el dataset tiene 20 millones de filas y el filtro deja 5 millones, cada gráfico tiene menos que calcular.

1. Arrastra el panel de filtro a la página y presiona el signo más.
2. Elige el dataset y los campos, como nombre y tipo de cuenta.
3. En las propiedades, oculta el título y pon los filtros por fila según la cantidad que usas.
4. Define los colores del campo, del valor y del fondo.

**Bloqueo.** Puedes elegir un valor y bloquearlo. Quienes ven el dashboard ven el filtro, pero no pueden cambiarlo. En el video luego se borra el panel, y el filtro sigue funcionando, solo que invisible.

Un filtro oculto da números que después nadie puede explicar. Si lo usas, escríbelo en un widget de texto. Y no lo trates como seguridad: las filas que la gente no debe ver van detrás de un predicado de seguridad.
