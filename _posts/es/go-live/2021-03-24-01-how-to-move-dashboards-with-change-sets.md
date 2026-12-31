---
title: Pasa dashboards a producción con change sets
nav: Change sets
description: Los change sets son la forma simple de pasar dashboards del sandbox a producción. Mira lo que la Metadata API te deja por arreglar.
lang: es
section: go-live
number: 1
slug: how-to-move-dashboards-with-change-sets
icon: package-open
permalink: "/es/go-live/how-to-move-dashboards-with-change-sets/"
video: "-_XMAbPTbW4"
start: 15.2
end: 124.3
moments:
- at: 15
  label: Formas de mover tu trabajo
- at: 38
  label: Los Id de dataset son distintos
- at: 78
  label: Lleva también el XMD del dataset
- at: 90
  label: El formato condicional va aparte
questions:
- q: Un dashboard funciona en el sandbox y muestra errores al copiar su JSON a producción. ¿Por qué?
  a: El JSON puede contener el Id del dataset del sandbox. Producción tiene otro Id para el mismo dataset, así que hay que reemplazarlo.
- q: Implementaste un dashboard y su dataflow, pero los gráficos están vacíos. ¿Qué falta?
  a: Ejecutar la sincronización y el dataflow o la receta en producción. Una implementación mueve las definiciones, no las filas de un dataset.
links:
- title: 'Salesforce Developers: consideraciones para empaquetar el XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
Creaste un dashboard en un sandbox y lo quieres en producción. Hay dos formas comunes.

Los **change sets** son la opción más segura para la mayoría de los equipos. Eliges los recursos en Setup, los subes y los implementas en la otra org. Revisa las dependencias antes de subirlos, porque un dashboard no sirve sin su dataset y el trabajo que lo llena.

La **Metadata API** o copiar el JSON te da más control y más cosas que arreglar a mano:

- El JSON del dashboard puede contener Id de datasets. El Id en producción es distinto, así que búscalo y reemplázalo.
- El XMD del dataset, con etiquetas, formatos y colores, también hay que moverlo.
- El XMD propio del dashboard guarda el formato condicional. Si lo olvidas, el dashboard funciona pero los colores desaparecen.

Ninguna de las dos mueve datos. Después de implementar, ejecuta la sincronización y la receta o el dataflow en producción.

Revisa el predicado de seguridad de cada dataset en producción antes de compartir la app.
