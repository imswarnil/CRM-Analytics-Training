---
title: 'Sincronización completa o incremental: ¿cuál usar?'
nav: Completa o incremental
description: La sincronización incremental lee solo lo que cambió y es rápida, pero puede omitir borrados y cambios de fórmulas. Haz una completa de vez en cuando.
lang: es
section: data-sync
number: 2
slug: full-or-incremental
icon: history
permalink: "/es/data-sync/full-or-incremental/"
video: Dll-NX8n5ys
start: 122.3
end: 195.6
moments:
- at: 122
  label: Más dataflows y conectores
- at: 136
  label: El límite de 100 objetos
- at: 157
  label: Por qué aún necesitas una sincronización completa
questions:
- q: Las oportunidades borradas siguen en un dashboard aunque la sincronización corre cada hora. ¿Por qué?
  a: El objeto probablemente usa sincronización incremental, que busca registros cambiados y puede omitir borrados. Ejecuta una sincronización completa y luego la receta o el dataflow.
- q: "¿Por qué un campo de fórmula puede quedar desactualizado tras una sincronización incremental?"
  a: Cuando el resultado de una fórmula cambia por otro registro, la fecha de última modificación de este registro no cambia. La sincronización incremental no ve ningún cambio y lo omite.
---
La sincronización tiene dos formas principales de correr para cada objeto.

**Completa** vuelve a leer todos los registros. Es más lenta y siempre correcta.

**Incremental** lee solo los registros que cambiaron desde la última ejecución. Es rápida y una buena opción para objetos grandes de Salesforce que se sincronizan muchas veces al día.

El punto débil de la incremental es lo que no puede ver. Mira la fecha de modificación de un registro. Un registro borrado puede quedarse en tu copia, y un valor que cambió sin tocar esa fecha, como una fórmula, se omite. Entonces el dashboard muestra números que ya no coinciden con Salesforce, y ningún trabajo reporta un error.

El remedio es fácil: ejecuta una sincronización completa cada cierto tiempo, por ejemplo cada fin de semana. También hay una opción completa periódica para objetos de Salesforce que combina las dos.

Dos puntos más para planear. Puedes sincronizar hasta 100 objetos, sumando Salesforce y otras fuentes. Y la sincronización tiene su propio horario, separado del de tus recetas y dataflows.
