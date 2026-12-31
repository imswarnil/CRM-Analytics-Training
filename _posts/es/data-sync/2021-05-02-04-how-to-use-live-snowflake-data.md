---
title: Datos en vivo de Snowflake y conexiones de salida
nav: En vivo y salida
description: Consulta en vivo una tabla de Snowflake desde un dashboard sin copiarla y envía datos preparados a S3 o Snowflake con una conexión de salida.
lang: es
section: data-sync
number: 4
slug: how-to-use-live-snowflake-data
icon: snowflake
permalink: "/es/data-sync/how-to-use-live-snowflake-data/"
video: Dll-NX8n5ys
start: 388.6
end: 548.2
moments:
- at: 388
  label: Conecta a través de MuleSoft
- at: 402
  label: Copia la tabla o consúltala en vivo
- at: 441
  label: Crea un dataset en vivo
- at: 465
  label: Envía datos a S3 o Snowflake
- at: 516
  label: Encuéntralo en datasets en vivo
questions:
- q: "¿Cuál es la diferencia entre una tabla de Snowflake sincronizada y una en vivo?"
  a: Una tabla sincronizada se copia en CRM Analytics según un horario. Una en vivo se queda en Snowflake y cada consulta del dashboard se ejecuta ahí, así que los datos están al día, pero la velocidad depende de Snowflake.
- q: "¿Cómo envías datos de CRM Analytics a otro sistema?"
  a: Crea una conexión de salida, por ejemplo a S3 o Snowflake, y escribe en ella desde una receta con un nodo de salida.
---
No todos los datos tienen que copiarse. Hay tres formas de trabajar con fuentes externas.

**Conexión de entrada.** La sincronización de datos copia la tabla según un horario. Luego las recetas pueden unirla con datos de Salesforce.

**Conexión en vivo.** La tabla se queda en Snowflake. La eliges, escoges una app donde guardarla y aparece en Analytics Studio como un dataset en vivo. La exploras como cualquier dataset, pero cada clic envía una consulta a Snowflake y trae la respuesta.

**Conexión de salida.** Los datos van en sentido contrario. Una receta escribe su resultado en S3 o Snowflake, donde otros equipos pueden usarlo.

Elige en vivo cuando la tabla es muy grande o debe estar al día. Elige una copia cuando necesitas unirla con registros de Salesforce o cuando importa la velocidad para muchos usuarios. Con datos en vivo, cada clic de cada persona es trabajo para el almacén de datos, y alguien paga por eso.

El nombre actual de Salesforce para la opción en vivo es direct data.
