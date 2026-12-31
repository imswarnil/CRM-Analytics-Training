---
title: "Conjuntos de permisos de CRM Analytics"
description: "Manage Analytics da control total de administrador. Otros conjuntos de permisos más limitados permiten solo ver, descargar datos o crear dashboards."
lang: es
section: crm-analytics-setup
number: 2
slug: permission-sets
nav: "Conjuntos de permisos"
icon: shield-check
permalink: /es/crm-analytics-setup/permission-sets/
video: "0UrasqsdHXU"
start: 72
end: 124
moments:
  - at: 72
    label: "Los permisos definen qué puede hacer cada usuario"
  - at: 90
    label: "Manage Analytics es el permiso de administrador"
  - at: 106
    label: "Conjuntos más limitados para otros roles"
questions:
  - q: "¿Cuál es la diferencia entre Manage Analytics y Use Analytics?"
    a: "Manage Analytics es para administradores e incluye los trabajos de datos y los ajustes. Use Analytics permite abrir lo que se compartió con cada persona."
  - q: "¿Cómo configurarías el acceso para lectores, creadores y administradores?"
    a: "Crea un conjunto de permisos por rol. Los lectores usan Analytics, los creadores también crean apps y dashboards, y los administradores gestionan todo. Da a cada persona solo el que necesita."
---
La licencia le da al usuario el producto. El conjunto de permisos dice qué puede hacer en él. Puedes combinar varios permisos en un conjunto, o dejarlo muy pequeño.

Tres niveles típicos:

- **Administrador**: Manage Analytics. Este único permiso da control sobre todo el producto, así que pocas personas deberían tenerlo.
- **Creador**: permiso para crear y editar dashboards.
- **Lector**: Use Analytics y, quizás, permiso para descargar datos.

Define estos conjuntos al inicio del proyecto y anota quién pertenece a cada uno. Quitar permisos después, cuando la gente ya se acostumbró, es un trabajo lento.

El error común es darle Manage Analytics a todos porque así desaparece cualquier problema de acceso. También permite que cualquier usuario cambie los trabajos de datos y los ajustes. Ten cuidado también con las descargas: un archivo que salió del sistema ya no está protegido por él.
