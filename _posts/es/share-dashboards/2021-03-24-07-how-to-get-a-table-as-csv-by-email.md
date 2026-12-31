---
title: Recibe una tabla como CSV por correo
description: Suscríbete a una tabla del dashboard y sus filas llegan como un CSV adjunto al correo programado. Necesita un permiso extra y tiene límites.
lang: es
section: share-dashboards
number: 7
slug: how-to-get-a-table-as-csv-by-email
nav: Tablas por correo
icon: file-spreadsheet
permalink: "/es/share-dashboards/how-to-get-a-table-as-csv-by-email/"
video: O3VOuWrCsIY
start: 1000.4
end: 1143.8
moments:
- at: 1000
  label: Las tablas funcionan distinto
- at: 1037
  label: El permiso extra
- at: 1076
  label: Un archivo CSV en el correo
- at: 1100
  label: Límites de tamaño y de tablas
questions:
- q: Un usuario puede suscribirse a gráficos, pero no a tablas. ¿Qué falta?
  a: Las tablas sacan datos reales de la org, así que necesitan más que el permiso de suscripción. Agrega Download CRM Analytics Data con un conjunto de permisos.
- q: "¿Qué riesgo señalas antes de permitir suscripciones a tablas?"
  a: El CSV sale de Salesforce y puede reenviarse a cualquiera, así que compartir la app ya no lo protege. Da el permiso solo a quien lo necesita y deja fuera de la tabla los campos sensibles.
---
Puedes suscribirte a una tabla igual que a un gráfico, pero el resultado es distinto. Un gráfico llega como imagen. Una tabla llega como un **archivo CSV** adjunto al correo, con los datos dentro.

Como las filas salen de la org, el permiso normal de suscripción no basta. Si falta la opción de suscribirse en una tabla:

1. En Setup, crea un conjunto de permisos pequeño solo para esto.
2. Activa el permiso extra.
3. Asígnalo a los usuarios que necesitan el archivo.
4. Pídeles que recarguen y abran de nuevo el menú de la tabla.

El video muestra un permiso con nombre de suscripciones de tablas. Trailhead ahora indica **Download CRM Analytics Data** como el que necesitas.

Hay límites. El video dice unos 3 MB por archivo, además de un límite de tablas por suscripción. Revisa en Salesforce Help los números actuales antes de prometérselo a un equipo.

Si alguien quiere una exportación completa cada noche, usa una conexión de salida u otra integración.
