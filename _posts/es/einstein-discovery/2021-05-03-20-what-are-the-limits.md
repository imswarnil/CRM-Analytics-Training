---
title: Límites de Einstein Discovery y qué hacer al implementar
nav: Límites y próximos pasos
description: Conoce los límites de filas y columnas antes de planear, halla las cifras actuales en Salesforce Help y vigila cada modelo después de implementarlo.
lang: es
section: einstein-discovery
number: 20
slug: what-are-the-limits
icon: ruler
permalink: "/es/einstein-discovery/what-are-the-limits/"
video: ihmdSFf7-6Y
start: 1247.8
end: 1381.4
moments:
- at: 1247
  label: Implementar e historial de versiones
- at: 1265
  label: Practica con datos que conoces
- at: 1278
  label: Límites en una org gratis
- at: 1296
  label: Dónde encontrar los límites
- at: 1327
  label: Límites de predicciones
- at: 1352
  label: Vigila lo que implementas
questions:
- q: "¿Cuántas filas y columnas necesita un modelo de Einstein Discovery?"
  a: 'Al menos 400 filas con resultado conocido y 3 columnas: el resultado y dos entradas. El máximo son 20 millones de filas.'
- q: "¿Qué límites importan cuando miles de usuarios verán una predicción?"
  a: La cantidad de predicciones que tu org puede ejecutar en un período. Cuenta los registros puntuados, cada cuánto cambian y la puntuación masiva, y compáralo con tu licencia.
links:
- title: 'Salesforce Help: capacidades y requisitos de Einstein Discovery'
  url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5
- title: 'Trailhead: implementar un modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Cuando el modelo te guste, puedes implementarlo desde la misma pantalla. El historial de versiones guarda las ejecuciones anteriores, así que puedes volver atrás.

Antes de planear un proyecto real, consulta los límites. Busca en Salesforce Help "Einstein Discovery Capacities and Requirements". Los principales para crear un modelo:

- al menos 400 filas con resultado conocido
- como máximo 20 millones de filas
- al menos 3 columnas: el resultado y otras dos

Las orgs de práctica gratis permiten menos que una de pago. Las cifras del video son de memoria y de 2021, así que revisa la página actual.

También hay límites de cuántas predicciones puedes ejecutar. Multiplica la cantidad de registros por cada cuánto cambian antes de prometer puntuaciones a toda la empresa.

Después de implementar, abre Model Manager de vez en cuando. Busca alertas y precisión en descenso.

Para practicar, carga un archivo sobre algo que conozcas bien, del trabajo o de un pasatiempo. Notarás los insights raros mucho más rápido que con datos de otra persona.
