---
title: "¿Resolverlo en los datos o en el dashboard?"
nav: Datos o dashboard
description: Un cálculo puede vivir en una receta o en un dashboard. Ponlo en los datos si muchos dashboards lo necesitan y en el dashboard si es algo de una vez.
lang: es
section: technical-terms
number: 2
slug: fix-it-in-the-data-or-on-the-dashboard
icon: scale
permalink: "/es/technical-terms/fix-it-in-the-data-or-on-the-dashboard/"
video: gIba679YfL0
start: 138.4
end: 220.7
moments:
- at: 138
  label: Dos lugares para resolver un problema
- at: 150
  label: Resuélvelo en los datos
- at: 178
  label: Resuélvelo en el dashboard
- at: 194
  label: Lo que te cuesta después
questions:
- q: "¿Cuándo calcularías un campo en una receta y no en una consulta del dashboard?"
  a: Cuando más de un dashboard lo necesita, o cuando cuesta calcularlo. Así se calcula una vez por ejecución y significa lo mismo en todas partes.
- q: "¿Cuál es el riesgo de guardar la lógica de negocio en consultas de dashboard?"
  a: Cada dashboard tiene su propia copia. Cuando cambia la regla, alguien tiene que hallar y cambiar cada copia, y normalmente se olvida alguna.
---
La mayoría de los problemas de analítica se pueden resolver en dos lugares.

**En los datos.** Una receta o un dataflow une objetos y calcula campos nuevos antes de que alguien abra un dashboard. El dataset llega casi listo, así que crear gráficos sobre él es fácil.

**En el dashboard.** Aquí puedes conectar dos datasets, escribir a mano una consulta en SAQL o usar bindings en el JSON del dashboard.

La vía del dashboard suele ser más rápida para la primera versión. No necesitas acceso a los trabajos de datos ni una ejecución nueva. El precio llega después: el segundo dashboard que necesite el mismo número requiere el mismo trabajo, y el tercero también.

Una regla simple: si la lógica es una definición de negocio, como "cliente activo", ponla en los datos. Si solo trata de cómo se comporta una pantalla, ponla en el dashboard.

Tu equipo también importa. Un especialista en datos y un diseñador de dashboards elegirán distinto, y las dos respuestas pueden funcionar siempre que acuerden una.
