---
title: "Arquitectura de CRM Analytics: flujo de datos"
description: "Los datos llegan de objetos de Salesforce, conectores, CSV o una API, se preparan y alimentan datasets y dashboards. Las conexiones en vivo evitan la copia."
lang: es
section: crm-analytics-basics
number: 3
slug: crm-analytics-architecture
icon: network
permalink: /es/crm-analytics-basics/crm-analytics-architecture/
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
