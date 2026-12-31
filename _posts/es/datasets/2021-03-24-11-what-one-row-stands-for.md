---
title: 'Nivel de detalle del dataset: qué representa una fila'
nav: "¿Qué es el grain?"
description: El nivel de detalle (grain) es lo que representa una fila de tu dataset. Aprende a elegirlo, conservarlo con lookups y probarlo comparando dos conteos.
lang: es
section: datasets
number: 11
slug: what-one-row-stands-for
icon: scan-search
permalink: "/es/datasets/what-one-row-stands-for/"
video: y75FIZalPHU
start: 97.7
end: 419.8
moments:
- at: 97
  label: De qué trata el dataset
- at: 164
  label: Una fila, una oportunidad
- at: 204
  label: Entran 1,000 filas, salen 1,000
- at: 286
  label: Halla el nivel de detalle de un dataset desconocido
- at: 350
  label: Compruébalo en una lente
questions:
- q: "¿Qué es el nivel de detalle (grain) de un dataset?"
  a: Es lo que representa una fila, por ejemplo una oportunidad o un producto de oportunidad. Decide en qué conteos y sumas puedes confiar.
- q: Recibes un dataset sin documentación. ¿Cómo averiguas su nivel de detalle?
  a: Compara el conteo de filas con el conteo único del ID que sospechas. Si son iguales y ningún ID está vacío, ese ID es el nivel. Si hay más filas que ID, las filas se repiten.
snippets:
- title: Compara filas con ID de oportunidad únicos
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by all;
    q = foreach q generate count() as 'Rows', unique('Id') as 'Unique_Ids';
---
El nivel de detalle responde una pregunta: ¿qué es aquí una sola fila? En un dataset de oportunidades es una oportunidad. En uno de casos es un caso.

Defines el nivel de detalle cuando eliges el objeto raíz. Los lookups lo conservan. Si entran 1,000 oportunidades y buscas con lookup su cuenta y su propietario, salen 1,000 filas, solo más anchas. Agrega los campos del padre que necesitarás para enlazar datasets más adelante.

Cuando alguien te entrega un dataset sin notas, pruébalo:

1. Ábrelo en una lente y lee el conteo de filas.
2. Cambia la medida al conteo único del ID que sospechas.
3. Compara los dos números.

Si ambos dicen 674, cada fila es una oportunidad distinta y la suma del monto se puede reportar con confianza. Si hay más filas que ID, algunas oportunidades aparecen más de una vez y la suma es demasiado alta.

Escribe el nivel de detalle en la descripción del dataset. Es lo primero que preguntará la siguiente persona.
