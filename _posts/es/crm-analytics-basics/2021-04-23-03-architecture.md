---
title: "Arquitectura de CRM Analytics: flujo de datos"
description: "Los datos llegan de objetos de Salesforce, conectores, CSV o una API, se preparan y alimentan datasets y dashboards. Las conexiones en vivo evitan la copia."
lang: es
section: crm-analytics-basics
number: 3
slug: architecture
nav: "Arquitectura"
icon: network
permalink: /es/crm-analytics-basics/architecture/
video: "aPwndqsmaGk"
start: 515
end: 662
moments:
  - at: 515
    label: "Formas de traer datos"
  - at: 581
    label: "Conexiones en vivo y de salida"
  - at: 628
    label: "Por qué no hace lenta tu org"
questions:
  - q: "¿Cómo llegan los datos a CRM Analytics?"
    a: "Por la conexión local de Salesforce, conectores a otras nubes, la carga de un CSV o la External Data API, que también pueden usar las herramientas ETL."
  - q: "¿Qué es un dataset en vivo?"
    a: "Un dataset en vivo consulta directamente una fuente externa, como Snowflake, sin copiar las filas. Úsalo cuando los datos son demasiado grandes para copiarlos o deben estar al día."
---
CRM Analytics funciona junto a tu org de Salesforce, en la misma nube. Los datos pueden llegar de varias formas:

- La conexión local incluida lee objetos estándar y personalizados de Salesforce.
- Los conectores leen otras nubes de Salesforce y otros sistemas en la nube.
- Puedes subir un archivo CSV.
- Una herramienta ETL, o tu propio código con la API, puede enviar los datos.

Los datos llegan a una capa de preparación. Ahí unes fuentes, agregas campos calculados y guardas datasets. Sobre esos datasets se construyen los dashboards, las historias y las predicciones.

Copiar no es la única opción. Una conexión en vivo consulta una fuente como Snowflake donde está, sin guardar las filas. Una conexión de salida funciona al revés: envía datos ya preparados, por ejemplo a Amazon S3 o Snowflake.

Mucha gente teme que las consultas pesadas hagan lento a Salesforce. No pasa, porque la analítica corre en su propio hardware, separado de la base de datos que guarda tus registros.
