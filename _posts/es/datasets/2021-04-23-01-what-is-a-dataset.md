---
title: "¿Qué es un dataset?"
nav: "¿Qué es un dataset?"
description: Un dataset es una copia comprimida de registros relacionados, hecha para responder preguntas rápido. Mira qué contiene y por qué se crea antes del dashboard.
lang: es
section: datasets
number: 1
slug: what-is-a-dataset
icon: table-2
permalink: "/es/datasets/what-is-a-dataset/"
video: "-0mp2mUjyVI"
start: 3.7
end: 114.4
moments:
- at: 3
  label: Por qué primero se copian los datos
- at: 46
  label: Objetos relacionados en un solo lugar
- at: 90
  label: Cómo se guardan los datos
questions:
- q: "¿Qué es un dataset en CRM Analytics?"
  a: Una copia guardada y desnormalizada de datos, a menudo de varios objetos relacionados. Está comprimida e indexada para que lentes y dashboards consulten muchas filas rápidamente.
- q: "¿Un dataset muestra datos en vivo de Salesforce?"
  a: No. Muestra los datos de la última ejecución de la receta o el dataflow que lo crea. Usa una conexión en vivo o una consulta directa a Salesforce cuando un widget necesite registros actuales.
---
Un dataset es donde CRM Analytics guarda los datos detrás de tus gráficos. En lugar de leer registros de Salesforce cada vez que alguien abre un dashboard, lee esta copia preparada.

Un dataset suele servir a un solo tema. Toma las oportunidades: cada fila tiene la oportunidad, y junto a ella guardas detalles de objetos relacionados, como el nombre de la cuenta, su industria y el propietario. Salesforce los tiene en tres tablas. El dataset los pone lado a lado, así que un gráfico puede agrupar montos por industria sin unir nada.

El almacenamiento está comprimido e indexado, por eso los grandes volúmenes igual responden rápido. No necesitas conocer los detalles internos para usarlo.

También existen las conexiones en vivo y las consultas directas, para widgets que deben mostrar el estado actual. Para la mayor parte del trabajo crearás datasets.

Lo que debes recordar: es una copia. Si un número se ve viejo, revisa cuándo se actualizó el dataset por última vez antes de dudar del gráfico.
