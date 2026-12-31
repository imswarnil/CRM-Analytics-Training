---
title: Dataflow, XMD, JSON de dashboard y SAQL explicados
nav: Cuatro términos
description: 'Cuatro términos técnicos en palabras simples: dataflows y recetas preparan datos, XMD define cómo se ven, JSON describe el dashboard y SAQL consulta.'
lang: es
section: technical-terms
number: 3
slug: dataflow-xmd-json-and-saql-explained
icon: book-open
permalink: "/es/technical-terms/dataflow-xmd-json-and-saql-explained/"
video: gIba679YfL0
start: 220.6
end: 323.8
moments:
- at: 220
  label: Cada gráfico es un conjunto de instrucciones
- at: 251
  label: Dataflows y recetas
- at: 266
  label: 'XMD: etiquetas, formatos y colores'
- at: 292
  label: JSON del dashboard
- at: 306
  label: SAQL
questions:
- q: "¿Qué es el XMD en CRM Analytics?"
  a: 'Metadatos extendidos: un archivo JSON unido a un dataset que guarda etiquetas, formatos de número, colores y acciones. Cambia cómo se ven los datos, no los datos.'
- q: "¿Qué es SAQL y tienes que saberlo?"
  a: Es el lenguaje de consultas detrás de las lentes y los dashboards. El creador lo escribe por ti, así que solo lo necesitas para consultas que el creador no puede hacer.
snippets:
- title: 'Una consulta SAQL pequeña: monto por etapa'
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Salesforce Developers: introducción al JSON del dashboard'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
- title: 'Salesforce Developers: estructura del archivo XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-json.html
---
Un gráfico es el resultado de instrucciones: qué datos, qué filtro, qué grupo, qué medida, qué tipo de gráfico, qué colores. Los términos técnicos son nombres de los lugares donde viven esas instrucciones.

- **Los dataflows y las recetas** llevan los datos del origen a un dataset y los cambian en el camino.
- **XMD** (metadatos extendidos) pertenece a un dataset. Guarda etiquetas, formatos de número, colores y acciones. Piensa en él como la pintura: cambia el aspecto, nunca los valores.
- **El JSON del dashboard** es el dashboard escrito como texto. Enumera cada consulta y cada widget, y dice cómo se afectan entre sí.
- **SAQL** es el lenguaje de consultas. Arma un gráfico con clics y CRM Analytics escribe el SAQL por ti. Lo escribes tú solo cuando los clics no alcanzan.

Los dos primeros están en la capa de datos, los dos últimos en el dashboard.

Al principio basta con saber de cuál habla un colega.
