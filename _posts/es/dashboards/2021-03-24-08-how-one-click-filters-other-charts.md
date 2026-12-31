---
title: 'Faceting: cómo un clic filtra otros gráficos'
nav: Clic para filtrar
description: Selecciona una barra y el mapa salta a su estado. Aprende cómo el faceting une widgets, cómo permitir varias selecciones y por qué faltan estados.
lang: es
section: dashboards
number: 8
slug: how-one-click-filters-other-charts
icon: mouse-pointer-2
permalink: "/es/dashboards/how-one-click-filters-other-charts/"
video: pBkGxhKw5p4
start: 1320.3
end: 1404.7
moments:
- at: 1320
  label: Prueba ambos gráficos en la vista previa
- at: 1332
  label: Un clic acerca el mapa
- at: 1344
  label: Solo una selección a la vez
- at: 1379
  label: Por qué algunas ventas no muestran estado
questions:
- q: Un gráfico debe enviar su selección a otros, pero no reaccionar a ellos. ¿Es posible?
  a: Sí. El faceting tiene ajustes separados para enviar selecciones y para aplicar filtros de otros widgets, así que puedes apagar uno y dejar el otro.
- q: Haces clic en una oportunidad y el mapa queda vacío. ¿Está roto el dashboard?
  a: Probablemente no. La cuenta puede no tener estado de facturación, o la oportunidad no tener cuenta. Mira la fila en una tabla antes de cambiar el dashboard.
links:
- title: 'Trailhead: haz interactivos los widgets del dashboard'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Abre la vista previa y haz clic en una oportunidad. El mapa se acerca al estado de su cuenta. Tú no configuraste eso. Los widgets con consultas sobre el mismo dataset se filtran entre sí de forma predeterminada, y eso se llama faceting.

Lo controlas en los ajustes de cada consulta:

- **Faceting** decide a qué otras consultas escucha: todas, algunas o ninguna.
- **Broadcasting** decide si sus propias selecciones se envían a las otras.
- **Selection type** decide si un usuario puede elegir un valor o varios. El gráfico de barras del video permite uno.

Algunos clics dan un mapa vacío. Es un problema de datos. La oportunidad no tiene cuenta, o la cuenta no tiene estado de facturación.

Decide qué hacer con esos huecos en la receta, por ejemplo reemplazando el valor vacío por "Unknown". Si no, un usuario lo encontrará en una reunión y dejará de confiar en la página.

El faceting funciona dentro de un dataset. Los gráficos de datasets distintos necesitan una conexión entre ellos.
