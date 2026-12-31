---
title: "Ajustes de Analytics en Salesforce"
description: "Encuentra los ajustes de Analytics en la Configuración de Salesforce, activa o desactiva funciones y prueba las beta en un sandbox antes de producción."
lang: es
section: crm-analytics-setup
number: 5
slug: analytics-settings
nav: "Ajustes de Analytics"
icon: settings
permalink: /es/crm-analytics-setup/analytics-settings/
video: "0UrasqsdHXU"
start: 312
end: 366
moments:
  - at: 312
    label: "Abre los ajustes de Analytics"
  - at: 326
    label: "Activa o desactiva funciones"
  - at: 342
    label: "Prueba funciones beta en un sandbox"
questions:
  - q: "¿Cómo se activa CRM Analytics en una org?"
    a: "En Configuración, busca Analytics, abre Getting Started y activa CRM Analytics. Luego asigna licencias y conjuntos de permisos a los usuarios."
  - q: "¿Por qué probar primero los ajustes de Analytics en un sandbox?"
    a: "Algunos ajustes activan funciones beta o cambian cómo se cargan los datos. Un sandbox muestra el efecto antes de que usuarios y dashboards reales dependan de ello."
---
La última parte de la primera configuración es la página de ajustes. En la Configuración de Salesforce, busca Analytics y abre Settings. Verás una lista de funciones con casillas.

Estas opciones pertenecen a una sola org. Lo que activas en un sandbox no se activa solo en producción, así que anota cada cambio y repítelo ahí a propósito.

Recorre la lista una vez al inicio de un proyecto:

1. Lee qué hace cada opción.
2. Deja apagado lo que el proyecto no necesita. Las conexiones de salida, por ejemplo, envían datos fuera del sistema, así que alguien debe decidir que se quieren usar.
3. Prueba primero las funciones beta en un sandbox. En la primavera boreal de 2021, escribir consultas en SQL era una de ellas.

Las funciones y sus etiquetas beta han cambiado desde la grabación, así que lee tu propia página y no la del video. Si en tu org falta un menú o un conector que viste en un tutorial, esta página es un buen lugar para buscar.
