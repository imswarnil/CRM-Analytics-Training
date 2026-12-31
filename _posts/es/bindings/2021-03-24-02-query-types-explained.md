---
title: 'Tipos de consulta: aggregateflex, saql, soql'
description: El tipo de consulta decide cómo escribes un binding. Aprende a reconocer steps aggregateflex, grain, saql, staticflex y soql en el JSON del dashboard.
lang: es
section: bindings
number: 2
slug: query-types-explained
nav: Tipos de consulta
icon: layers
permalink: "/es/bindings/query-types-explained/"
video: vVw8j_tw7KQ
start: 365.5
end: 768.8
moments:
- at: 365
  label: Aggregate flex, la forma compacta
- at: 444
  label: Grain, la antigua tabla de valores
- at: 469
  label: Consultas SAQL
- at: 519
  label: Consultas propias con tus valores
- at: 574
  label: Consultas directas y Apex
- at: 674
  label: 'Ejemplo: lee el usuario conectado'
questions:
- q: "¿Qué es una consulta en forma compacta?"
  a: Es una consulta guardada como propiedades JSON separadas, como measures, groups y filters. La obtienes al crear un gráfico con clics, y su tipo usual es aggregateflex.
- q: "¿Cuándo usarías un step Apex?"
  a: Cuando ni un dataset ni SOQL pueden dar los datos, por ejemplo si debes llamar a otra API o correr lógica compleja. Necesita una clase Apex REST y un desarrollador que la cuide.
- q: "¿Participa un step soql en el faceting?"
  a: No. Sus resultados igual pueden filtrar otras consultas, pero tienes que escribir ese binding tú.
snippets:
- title: La misma pregunta en forma compacta
  lang: json
  code: |
    "Amount_by_Stage_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["sum", "Amount"]],
        "groups": ["StageName"]
      }
    }
- title: Y como SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = limit q 2000;
---
Antes de hacer binding a una consulta, mira su tipo en el JSON. El tipo te dice qué forma debe tener el valor.

- **aggregateflex** es lo que obtienes con clics. Medidas, grupos y filtros son propiedades separadas. Se le llama forma compacta.
- **grain** es el tipo antiguo para tablas de filas sueltas. Todavía aparece en dashboards viejos.
- **saql** guarda toda la consulta en una línea de texto.
- **staticflex** es una consulta propia (custom query). Tú escribes los valores, a menudo para un toggle. Antes se llamaba static step.
- **soql** lee objetos de Salesforce directamente, con el acceso de quien está mirando.
- **apex** llama a tu propia clase Apex.

El último ejemplo pide al objeto User un registro, la persona conectada. Un binding puede mostrar ese nombre.

Si copias un binding de una consulta compacta a una SAQL, a menudo fallará, porque una espera listas y la otra texto.
