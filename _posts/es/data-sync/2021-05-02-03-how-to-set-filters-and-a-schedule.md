---
title: 'Configura la sincronización: campos, filtros y horario'
nav: Campos y horario
description: Abre Connect en Data Manager para ver los objetos sincronizados, filtrar los grandes en el origen y dar a cada conexión su propio horario.
lang: es
section: data-sync
number: 3
slug: how-to-set-filters-and-a-schedule
icon: calendar-clock
permalink: "/es/data-sync/how-to-set-filters-and-a-schedule/"
video: Dll-NX8n5ys
start: 196.1
end: 388.8
moments:
- at: 196
  label: Encuentra Connect en Data Manager
- at: 246
  label: Qué campos se sincronizan
- at: 273
  label: Filtra filas en el origen
- at: 320
  label: Ejecútalo ahora o cambia el modo
- at: 339
  label: Programa cada conexión
questions:
- q: Un objeto tiene 50 millones de filas y el dashboard necesita dos años. ¿Dónde filtras?
  a: En la configuración de sincronización del objeto, para que solo se copien esas filas. Todos los datasets creados con la copia reciben el filtro, así que asegúrate de que nadie necesite datos más antiguos.
- q: Un campo nuevo de Salesforce no aparece en tu receta. ¿Qué revisas?
  a: Comprueba que el campo esté seleccionado en el objeto sincronizado y que la sincronización corrió después. Luego comprueba que el usuario de integración tenga acceso de lectura.
---
Todo lo de la sincronización está en **Connect**, en Data Manager. La primera conexión es tu propia org de Salesforce. Aquí también se agregan conectores a otras fuentes, como Redshift u otra org.

**Campos.** Haz clic en un objeto para ver qué campos se copian. CRM Analytics copia solo los que alguien pidió, no el objeto completo.

**Filtro.** Puedes agregar un filtro a un objeto. Con 50 millones de oportunidades y la necesidad de solo este año y el pasado, el filtro puede bajarlo a 10 millones. Cada trabajo posterior es más rápido.

**Modo.** Para cada objeto puedes elegir completa o incremental.

**Horario.** Cada conexión tiene su propio horario, así que los datos de Salesforce pueden sincronizarse cada hora y el almacén de datos una vez por noche.

Cuidado con el filtro. Aplica a todos los datasets que usan este objeto. Si después un colega necesita cinco años de historial, su dataset mostrará dos y sin ningún aviso. Anota qué filtros pusiste y por qué.
