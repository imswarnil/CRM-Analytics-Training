---
title: Ejecuta la sincronización de datos antes del primer ejercicio de Einstein
nav: Sincroniza una vez
description: En una org de práctica, ejecuta la sincronización una vez en Data Manager para que el objeto Daily Sales tenga datos en CRM Analytics antes de crear un dataset.
lang: es
section: stories
number: 1
slug: how-to-run-data-sync-once
icon: refresh-cw
permalink: "/es/stories/how-to-run-data-sync-once/"
video: yys0c9zPyj4
start: 86.1
end: 181.0
moments:
- at: 86
  label: Un paso para las orgs de práctica
- at: 104
  label: Inicia sesión y abre Analytics Studio
- at: 123
  label: Abre Data Manager
- at: 140
  label: Revisa el objeto Daily Sales
- at: 154
  label: Ejecuta la sincronización ahora
questions:
- q: "¿Qué hace una sincronización de datos en CRM Analytics?"
  a: Copia datos de objetos de Salesforce a CRM Analytics. Después las recetas y los dataflows pueden usar la copia sincronizada.
- q: Un objeto está en la conexión pero no tiene datos en CRM Analytics. ¿Qué revisas?
  a: Comprueba si la sincronización se ha ejecutado alguna vez para él. Si no, ejecuta la conexión y espera a que termine el trabajo.
---
Este paso importa en una org de práctica nueva. El objeto personalizado **Daily Sales** y sus registros ya están ahí, pero quizá CRM Analytics todavía no los ha copiado.

1. Inicia sesión en login.salesforce.com con el usuario de tu org de práctica.
2. Abre Analytics Studio y ve a **Data Manager**.
3. Mira la conexión y busca el objeto Daily Sales. Revisa si se ha ejecutado alguna vez.
4. Si no, ejecuta ahora la conexión entera. Sincroniza todos sus objetos.

Solo necesitas hacer esto una vez para este ejercicio, y solo si no lo hiciste para uno anterior, como los de dashboards o datasets. La sincronización puede correr en segundo plano mientras miras los registros en Salesforce.

Si lo saltas, el objeto puede verse vacío cuando crees el dataset. Las pantallas han cambiado desde 2021, así que los nombres en Data Manager pueden ser un poco distintos.
