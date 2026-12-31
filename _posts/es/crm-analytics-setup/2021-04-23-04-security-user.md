---
title: "Usuario de seguridad de Analytics: qué hace"
description: "Hace posible la vista previa de recetas y lee campos de usuario para los predicados de seguridad, que deciden qué filas ve cada persona. Nunca lo elimines."
lang: es
section: crm-analytics-setup
number: 4
slug: security-user
nav: "Usuario de seguridad"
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
snippets:
  - title: "Predicado de seguridad: mostrar solo mis registros"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "Predicado de seguridad: mis registros o los de mi región"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Region' == "$User.Region__c"
links:
  - title: "Trailhead: seguridad de datos en CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
El usuario de seguridad de Analytics (Analytics Security User) es el segundo usuario especial que crea Salesforce. El video le atribuye dos tareas.

La primera es la vista previa de las recetas. Mientras construyes una receta ves filas de ejemplo en cada paso, y Ziad explica que este usuario es quien las lee.

La segunda importa más: la seguridad a nivel de fila. Un **predicado de seguridad** es un filtro en un dataset. Compara una columna de los datos con un campo de la persona que está mirando. Así, dos personas abren el mismo dashboard y una ve 1000 filas mientras la otra ve 2000.

Para hacer la comparación, CRM Analytics lee el objeto User a través del usuario de seguridad. Los campos de usuario estándar funcionan de inmediato. Si tu predicado usa un campo personalizado, como una región en el usuario, primero dale al usuario de seguridad acceso de lectura a ese campo.

Nunca elimines este usuario. La pestaña Ejemplos de código tiene dos predicados para empezar. El lado izquierdo es una columna del dataset y el derecho, un campo del usuario.
