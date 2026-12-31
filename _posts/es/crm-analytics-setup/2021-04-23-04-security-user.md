---
title: "Usuario de seguridad de Analytics: qué hace"
description: "Hace posible la vista previa de recetas y lee campos de usuario para los predicados de seguridad, que deciden qué filas ve cada persona. Nunca lo elimines."
lang: es
section: crm-analytics-setup
number: 4
slug: security-user
icon: lock
permalink: /es/crm-analytics-setup/security-user/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "Vista previa de recetas"
  - at: 265
    label: "Predicados de seguridad a nivel de fila"
  - at: 294
    label: "Acceso a campos de usuario personalizados"
questions:
  - q: "¿Qué es un predicado de seguridad?"
    a: "Un filtro en un dataset que decide qué filas ve cada usuario. Por ejemplo, 'OwnerId' == \"$User.Id\" muestra a cada persona solo los registros que le pertenecen."
  - q: "¿Cuál es la diferencia entre el usuario de integración y el usuario de seguridad?"
    a: "El usuario de integración lee los datos de Salesforce y los lleva a CRM Analytics. El usuario de seguridad lee campos del objeto User para los predicados de seguridad."
---
