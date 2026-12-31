---
title: Instala la app Sales Analytics desde una plantilla
nav: Instala Sales Analytics
description: 'Crea la app Sales Analytics en una org de práctica: abre las plantillas, pasa la revisión, elige Basic o Custom y espera a que carguen los datos.'
lang: es
section: apps
number: 2
slug: how-to-install-sales-analytics
icon: download
permalink: "/es/apps/how-to-install-sales-analytics/"
video: VpHRUao0AF0
start: 170.7
end: 311.0
moments:
- at: 170
  label: Crea una app desde una plantilla
- at: 212
  label: Lee el resumen
- at: 236
  label: Un dashboard que vale la pena copiar
- at: 250
  label: La revisión de la org
- at: 262
  label: Basic o Custom
- at: 286
  label: Ponle nombre y espera
questions:
- q: "¿Cuál es la diferencia entre Basic y Custom al crear la app Sales?"
  a: Basic usa la configuración estándar y no pregunta nada más. Custom abre un asistente donde eliges los objetos, campos y opciones que corresponden a tu org.
- q: La creación de una app desde una plantilla falla. ¿Qué revisas?
  a: Lee el mensaje en el registro de creación o en el correo. Una causa común es que Integration User no puede leer un campo que la plantilla necesita, o que la org no tiene los datos requeridos.
links:
- title: 'Trailhead: crear apps de CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
Necesitas la app Sales para algunos ejercicios posteriores, así que instálala en tu org de práctica.

1. En Analytics Studio, elige **Create** y luego **App**.
2. Esta vez elige una plantilla en lugar de una app en blanco: **Sales Analytics**.
3. Lee el resumen. Enumera los objetos que usa y muestra los dashboards que vas a recibir.
4. Deja que revise tu org. Una org de desarrollador gratis tiene campos estándar y normalmente pasa.
5. Elige **Basic** para practicar. **Custom** pregunta qué objetos y campos usas, y es la mejor opción en una org real.
6. Ponle nombre a la app y créala.

La creación corre en segundo plano. Genera muchos datasets y dashboards.

Mientras esperas, mira la vista previa del dashboard principal: números clave con gráficos pequeños arriba y enlaces a páginas de detalle abajo. Se lee como una página web, y es un diseño que puedes tomar prestado.

En la org de una empresa, haz esto primero en un sandbox. Los datos nuevos cuentan para tus límites.
