---
title: Snapshots de datos para ver tendencias en el tiempo
nav: Snapshots y tendencias
description: Salesforce guarda sobre todo cómo se ve un registro hoy. Guarda una copia con fecha cada día o semana y podrás mostrar cómo cambió el pipeline.
lang: es
section: apps
number: 3
slug: how-snapshots-show-trends
icon: camera
permalink: "/es/apps/how-snapshots-show-trends/"
video: VpHRUao0AF0
start: 311.8
end: 380.2
moments:
- at: 311
  label: Prueba las apps por tu cuenta
- at: 326
  label: Qué hace un snapshot
- at: 340
  label: Snapshot de un dataset o de un objeto
questions:
- q: "¿Por qué necesitas snapshots para informar sobre las tendencias del pipeline?"
  a: El registro de la oportunidad solo tiene el monto y la etapa actuales. Una copia con fecha de cada día o semana te permite comparar antes y ahora, incluso en campos sin seguimiento de historial.
- q: "¿Cómo creas un snapshot sin plantilla?"
  a: Usa una receta que lea las filas actuales, agregue la fecha de ejecución, las anexe a las filas guardadas antes y escriba de nuevo en el mismo dataset. Prográmala a diario o cada semana.
- q: "¿Cuál es el principal riesgo de los snapshots diarios?"
  a: El crecimiento de filas. 50,000 oportunidades abiertas copiadas a diario pasan de 18 millones de filas en un año. Copia solo las filas y campos necesarios, hazlo cada semana si basta y borra fechas antiguas.
---
Pide a Salesforce el pipeline del mes pasado y tienes un problema. La oportunidad muestra el monto y la etapa de hoy, y el valor de ayer casi siempre se perdió.

Un snapshot lo resuelve. Guardas una copia de las filas según un horario, cada una con su fecha. Después de algunas semanas puedes comparar dos fechas cualesquiera y trazar una línea entre ellas.

El video muestra una plantilla para esto, Snapshot Analytics. Puede copiar un dataset existente, o partir de un objeto de Salesforce e incluir objetos relacionados hasta tres niveles. Si tu org no la ofrece, una receta programada que anexe a su propio dataset hace el mismo trabajo.

Empieza pronto. Un snapshot no puede recuperar el pasado, así que el historial empieza el día en que lo activas.

Luego mantenlo pequeño. Cada ejecución agrega filas, así que elige las oportunidades abiertas y un puñado de campos. Y filtra siempre los gráficos por una fecha, o sumarás la misma venta una vez por cada copia.
