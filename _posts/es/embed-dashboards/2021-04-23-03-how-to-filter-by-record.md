---
title: Filtra un dashboard insertado por registro
description: Usa Add Dashboard Filter para pasar la cuenta actual a cada dataset, así el dashboard insertado muestra solo esa cuenta. Repítelo en cada dataset.
lang: es
section: embed-dashboards
number: 3
slug: how-to-filter-by-record
nav: Filtra por registro
icon: funnel
permalink: "/es/embed-dashboards/how-to-filter-by-record/"
video: keuwXKOcp1g
start: 261.2
end: 436.2
moments:
- at: 261
  label: Muestra solo esta cuenta
- at: 276
  label: Agrega un filtro de dashboard
- at: 325
  label: Repite para cada dataset
- at: 352
  label: Elige el operador
- at: 370
  label: Cuándo usar una cadena de filtro
- at: 409
  label: Altura, título y otros ajustes
questions:
- q: Un dashboard insertado tiene tres gráficos, pero uno todavía muestra todas las cuentas. ¿Por qué?
  a: Ese gráfico usa otro dataset sin filtro. Agrega un filtro de dashboard para cada dataset del dashboard.
- q: "¿Debes filtrar un dashboard insertado por nombre de cuenta o por ID de cuenta?"
  a: Por ID. Dos cuentas pueden tener el mismo nombre, y un nombre puede cambiar después de la última carga de datos. El ID es único y nunca cambia.
- q: "¿El filtro de inserción protege los datos?"
  a: No. Solo elige qué mostrar en esa página. Usa el compartir de la app y la seguridad a nivel de fila para controlar lo que puede ver un usuario.
links:
- title: 'Trailhead: filtrar un dashboard insertado'
  url: https://trailhead.salesforce.com/content/learn/projects/embed-an-einstein-analytics-dashboard-in-lightning-experience/filter-an-embedded-dashboard
---
Un dashboard insertado tiene que saber qué registro está abierto. El creador de filtros pasa ese valor.

1. En Lightning App Builder, selecciona el dashboard en la página.
2. Deja seleccionado el filter builder y presiona **Add Dashboard Filter**.
3. Elige el primer dataset, el campo en él y el campo correspondiente de la cuenta.
4. Deja el operador Equals y presiona OK.
5. Repite para cada uno de los otros datasets.
6. Guarda y abre una cuenta para probar.

El paso que la gente olvida es el cinco. Este dashboard tiene tres datasets, así que necesita tres filtros. Sin ellos, unos gráficos muestran un cliente y otros toda la empresa, y nada te avisa.

El video filtra por nombre de cuenta porque es fácil de seguir. El ID de cuenta es más seguro, porque los nombres pueden repetirse.

La otra opción es una **filter string**, que escribes a mano. Es útil en una página Visualforce o con una consulta directa. Los demás ajustes controlan la altura, el título y si los usuarios pueden explorar.
