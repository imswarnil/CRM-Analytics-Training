---
title: Calcula la antigüedad de una oportunidad en una receta
nav: Antigüedad
description: Cuenta los días entre dos fechas con la opción Date Difference en una receta, sin código, y corrige una antigüedad que sale negativa.
lang: es
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/es/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1117.5
end: 1241.8
moments:
- at: 1117
  label: Cuánto tiempo estuvo abierta la venta
- at: 1146
  label: Usa Date Difference sin código
- at: 1197
  label: Corrige un resultado negativo
questions:
- q: Date Difference da una cantidad negativa de días. ¿Qué pasa?
  a: Las dos fechas están al revés. Para la antigüedad de una oportunidad, empieza por la fecha de creación y usa la fecha de cierre como fecha final.
- q: "¿Cómo puedes calcular los días entre dos fechas sin escribir una fórmula?"
  a: Agrega una transformación sobre un campo de fecha y elige Date Difference. Escoges las dos fechas, así que no necesitas saber la sintaxis.
links:
- title: 'Salesforce Blogger: las fechas en las recetas, explicadas'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
La antigüedad es la cantidad de días desde la fecha de creación hasta la de cierre. Te dice cuánto tiempo estuvo abierta una venta.

1. En la receta, selecciona la fecha de creación y abre el menú de fórmulas.
2. Elige **Date Difference**.
3. Escoge la fecha de cierre como fecha final.
4. Ponle nombre al campo, por ejemplo "Opportunity Age", y haz clic en Apply.
5. Revisa la columna nueva en la vista previa.

**Qué puede salir mal.** Si los números son negativos, empezaste por la fecha equivocada. Borra la transformación, o edítala, y comienza con la fecha de creación.

Para esto no necesitas saber la sintaxis de las fórmulas. Usa una fórmula personalizada solo cuando la regla tenga condiciones, como contar hasta hoy en una venta que sigue abierta.

Haz esto en la receta y todos los dashboards mostrarán la misma antigüedad.
