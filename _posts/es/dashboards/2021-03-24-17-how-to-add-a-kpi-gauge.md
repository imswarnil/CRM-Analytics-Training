---
title: Agrega un widget de número y un KPI de gauge polar
nav: Número y gauge polar
description: Completa la fila de KPI con un gauge polar y un widget de número. Acorta números largos y pon el texto en rojo cuando el total esté bajo un límite.
lang: es
section: dashboards
number: 17
slug: how-to-add-a-kpi-gauge
icon: hash
permalink: "/es/dashboards/how-to-add-a-kpi-gauge/"
video: 947dd51bXE4
start: 1125.3
end: 1244.0
moments:
- at: 1125
  label: Agrega un gauge polar
- at: 1157
  label: Agrega un widget de número
- at: 1181
  label: Suma del monto externo
- at: 1193
  label: Título y número corto
- at: 1206
  label: Colorea el número con una regla
questions:
- q: Un widget de número muestra 1.2M, pero finanzas necesita la cifra exacta. ¿Qué puedes hacer?
  a: Desactiva el formato abreviado, o diles que pongan el mouse sobre el número en el modo de vista, que muestra el valor exacto.
- q: "¿Cuántos KPI pones arriba en un dashboard?"
  a: Solo los que llevan a una decisión, normalmente de tres a cinco. Con más, la gente no lee ninguno.
links:
- title: 'Trailhead: crea dashboards potentes rápidamente'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_build_powerful_dashboards_quickly
---
Junto a la tendencia van dos indicadores más.

**Gauge polar**

1. Arrastra un gráfico, hazlo pequeño y abre su consulta.
2. Deja el conteo de filas sin grupo.
3. Elige el gauge polar entre los gráficos sugeridos.

**Número**

1. Arrastra un widget de número y haz clic en su centro para crear la consulta.
2. Usa la suma del monto facturado externo, una medida que vino de un CSV y no de Salesforce. Deja fuera el grupo.
3. Escribe un título corto y activa el formato de número abreviado, para que una cifra larga quede como 1.2M.
4. En el formato condicional agrega una regla: si el valor está por debajo de mil millones, pon el texto en rojo.

Una regla puede colorear el fondo o el texto. El texto es más tranquilo, y en una página oscura suele bastar.

Revisa los ceros cuando escribas el límite. Mil millones tiene nueve, y un límite diez veces más pequeño hace que todo parezca bien.
