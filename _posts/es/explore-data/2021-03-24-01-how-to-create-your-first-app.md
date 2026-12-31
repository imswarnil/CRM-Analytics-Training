---
title: Agrega la pestaña Analytics y crea tu primera app
nav: Pestaña y app
description: Pon la pestaña Analytics en una app de Salesforce para que la encuentren y crea una app en blanco para tu trabajo y controlar quién la abre.
lang: es
section: explore-data
number: 1
slug: how-to-create-your-first-app
icon: panel-top
permalink: "/es/explore-data/how-to-create-your-first-app/"
video: G3NLtd5A1VM
start: 15.9
end: 171.8
moments:
- at: 15
  label: La pestaña falta en Sales
- at: 55
  label: Agrégala a la barra de navegación
- at: 85
  label: Crea una app en blanco
- at: 131
  label: Comparte la app
questions:
- q: Los usuarios dicen que no encuentran CRM Analytics en Salesforce. ¿Qué revisas?
  a: Primero su licencia y su conjunto de permisos. Luego agrega la pestaña Analytics a la app Lightning que usan o muéstrales Analytics Studio en el App Launcher.
- q: "¿Qué pasa cuando compartes una app con un rol?"
  a: Las personas de ese rol pueden abrir los dashboards, lentes y datasets de la app con el nivel de acceso que diste. La seguridad a nivel de fila del dataset aún limita qué filas ven.
links:
- title: 'Trailhead: crear apps de CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
La mayoría de los usuarios no buscará la analítica en el App Launcher. Ponla donde ya trabajan:

1. Abre la app de Salesforce que usan, como Sales.
2. Selecciona el lápiz al final de la barra de navegación.
3. Agrega **Analytics**, súbela en la lista y guarda.

Esto cambia tu propia barra de navegación. Para dar la pestaña a todos, un administrador la agrega a la app en App Manager.

Después, haz un lugar para tu trabajo. En Analytics Studio, elige **Create**, luego **App**, luego una app en blanco, y ponle nombre. Empieza vacía. Más adelante tendrá datasets, lentes y dashboards.

Una app es más que una carpeta. Su botón **Share** decide quién entra: usuarios sueltos, grupos o roles de Salesforce. Alguien sin acceso no recibe un error. La app simplemente no está en su lista, por eso "no veo el dashboard" muchas veces significa "no me compartieron la app".

Planea las apps según las personas que las usan, no según los datasets.
