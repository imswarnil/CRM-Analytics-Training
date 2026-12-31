---
title: Crea en producción y guarda copias de respaldo
nav: Crear en producción
description: Puedes crear dashboards en producción si usas una app aparte y un trabajo de datos aparte. Guarda también copias de tus archivos JSON.
lang: es
section: go-live
number: 2
slug: how-to-build-in-production-safely
icon: archive
permalink: "/es/go-live/how-to-build-in-production-safely/"
video: "-_XMAbPTbW4"
start: 124.1
end: 209.6
moments:
- at: 124
  label: "¿Es seguro crear en producción?"
- at: 141
  label: Usa una app aparte
- at: 170
  label: Respalda los archivos JSON
- at: 199
  label: Conserva versiones
questions:
- q: "¿Puedes desarrollar dashboards de CRM Analytics directamente en producción?"
  a: Sí, si las reglas de la empresa lo permiten. Los dashboards solo leen datos, así que una app privada y recetas aparte mantienen tu trabajo lejos de los usuarios hasta que esté listo.
- q: "¿Cómo recuperas una versión anterior de un dashboard?"
  a: CRM Analytics guarda versiones anteriores de dashboards, lentes, recetas y dataflows, hasta 20 de cada uno. Puedes restaurar una desde el historial de versiones, la REST API o Salesforce CLI.
links:
- title: 'Salesforce Developers: respaldo y restauración con la History API'
  url: https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-asset-history.html
---
Para el código Apex la respuesta siempre es "crea en un sandbox". La analítica es distinta, porque un dashboard lee datos y no los cambia. Muchos equipos crean en producción, donde los datos son reales y completos.

Es seguro con dos condiciones:

- Trabaja en una **app aparte** que solo puedan abrir quienes construyen.
- Usa una **receta o un dataflow aparte**, para que un error no rompa un dataset que la gente usa.

Cuando el dashboard esté listo, muévelo a la app compartida. Si tu empresa tiene reglas estrictas de publicación, usa un sandbox e implementa.

**Respaldos.** Cuando se grabó esto, el consejo era descargar los archivos de dataflow y guardar los dashboards con nombres nuevos. Hoy CRM Analytics guarda hasta 20 versiones anteriores de cada dashboard, lente, receta y dataflow. Ese historial se borra junto con el recurso, y no incluye el XMD de un dataset.

Así que el hábito antiguo todavía sirve. Descarga el JSON antes de un cambio grande y guárdalo fuera de la org.
