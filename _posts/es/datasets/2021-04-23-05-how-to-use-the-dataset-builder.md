---
title: Dataset builder, paso a paso
nav: Usa el dataset builder
description: 'Crea en el dataset builder un dataset de oportunidades con datos de cuenta y propietario: elige el dataflow, agrega relaciones y escoge los campos.'
lang: es
section: datasets
number: 5
slug: how-to-use-the-dataset-builder
icon: list-plus
permalink: "/es/datasets/how-to-use-the-dataset-builder/"
video: "-0mp2mUjyVI"
start: 943.9
end: 1309.2
moments:
- at: 943
  label: Empieza con datos de Salesforce
- at: 974
  label: Elige el dataflow
- at: 1044
  label: Comienza con Opportunity
- at: 1075
  label: Agrega Account y Owner
- at: 1113
  label: Qué pasa si empiezas con Account
- at: 1192
  label: Escoge los campos
questions:
- q: Después de usar el dataset builder, ¿dónde quedan guardados sus pasos?
  a: En el dataflow que elegiste al inicio, como nodos que extraen cada objeto, agregan los campos relacionados y registran el dataset.
- q: "¿Por qué Account no ofrece Opportunity como relación en el dataset builder?"
  a: El builder sigue los lookups de hijo a padre. Opportunity apunta a Account, así que puedes ir de Opportunity a Account, pero no al revés.
---
Este es el camino a un primer dataset de oportunidades:

1. Elige **Create**, **Dataset** y luego **Salesforce Data**.
2. Ponle nombre y elige un dataflow. El predeterminado sirve para practicar. En una org real, usa uno cuyo horario conozcas.
3. Selecciona **Opportunity** como primer objeto.
4. Usa el signo más en su nodo, abre las relaciones y une **Account** y el usuario **Owner**.
5. Usa otra vez el signo más en cada nodo para agregar campos: monto, etapa, fechas y nombre de la oportunidad, nombre, tipo e industria de la cuenta, nombre completo y foto del usuario.
6. Elige **Next**, escoge la app y crea el dataset.

El builder leyó las claves de unión desde Salesforce.

Cada fila sigue siendo una oportunidad, porque cada oportunidad tiene una sola cuenta y un solo propietario. Prueba lo mismo con Account primero y Opportunity ni siquiera aparece en la lista.

Revisa tus campos antes de presionar Next. Después no puedes volver a esta pantalla; los cambios posteriores se hacen en el dataflow.
