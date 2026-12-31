---
title: Agrega botones para este trimestre y el año pasado
nav: Botones de período
description: Deja cambiar entre este trimestre y el mismo del año pasado. Crea consultas para botones toggle, clónalas y evita que los botones desaparezcan.
lang: es
section: dashboards
number: 11
slug: how-to-add-date-toggles
icon: toggle-left
permalink: "/es/dashboards/how-to-add-date-toggles/"
video: 947dd51bXE4
start: 105.9
end: 369.4
moments:
- at: 105
  label: Botones para períodos de fecha
- at: 132
  label: Crea primero la consulta
- at: 186
  label: Oculta el valor que nadie necesita
- at: 213
  label: Suéltala en un widget toggle
- at: 237
  label: Clona la consulta para los años
- at: 320
  label: Evita que desaparezcan los botones
- at: 345
  label: Quita el espacio entre celdas
questions:
- q: Un toggle pierde algunos botones cuando seleccionas algo. ¿Cómo lo arreglas?
  a: La consulta detrás del toggle está siendo filtrada por otros widgets. Desactiva en esa consulta la aplicación de filtros por faceting y quedan todos los botones.
- q: ¿Dónde conviene calcular un valor como "mismo trimestre del año pasado"?
  a: En la receta, como un campo del dataset. Así un toggle puede usarlo directamente y todos los dashboards comparten la misma definición.
snippets:
- title: Las filas detrás del toggle de trimestre
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'Custom_Quarter' in ["Current Quarter", "Last Year Same Quarter"];
    q = group q by 'Custom_Quarter';
    q = foreach q generate 'Custom_Quarter' as 'Custom_Quarter', count() as 'count';
links:
- title: 'Trailhead: agrega selectores que filtran el dashboard'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
La receta ya marcó cada fila como trimestre actual, mismo trimestre del año pasado u otro. Ahora da a los usuarios botones para eso.

1. Crea una consulta llamada "Quarter selection" y agrúpala por ese campo.
2. Filtra el mismo campo para dejar fuera "other quarters". Nadie necesita un botón para eso.
3. Arrastra un widget toggle al lienzo y suelta la consulta encima.
4. Clona la consulta para el toggle de año. Cambia el nombre, el grupo y el filtro. El filtro todavía apunta al campo de trimestre, así que quítalo y agrega uno nuevo.

Pruébalo en la vista previa. Verás un problema: eliges un trimestre y algunos botones de año desaparecen. Los dos toggles se filtran entre sí.

Para evitarlo, abre la consulta de cada toggle y desactiva la aplicación de filtros por faceting. El toggle sigue filtrando los gráficos, pero nada filtra al toggle.

Un consejo de aspecto: si a los usuarios no les gustan los huecos entre widgets, pon en cero el espaciado de celdas del diseño.
