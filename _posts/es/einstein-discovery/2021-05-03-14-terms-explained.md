---
title: 'Términos de Einstein Discovery: un glosario breve'
nav: Glosario
description: Significados simples de binning, features, atípicos, indicadores fuertes, colinealidad, fuga de datos, segmentos y estado terminal.
lang: es
section: einstein-discovery
number: 14
slug: terms-explained
icon: book-a
permalink: "/es/einstein-discovery/terms-explained/"
video: 8j8znCSR_SU
start: 1793.9
end: 2089.6
moments:
- at: 1793
  label: Palabras de preparación de datos
- at: 1840
  label: Entradas, categorías y features
- at: 1910
  label: Binning y nivel de detalle
- at: 1943
  label: Atípicos e indicadores fuertes
- at: 1978
  label: Colinealidad y fuga
- at: 2020
  label: Palabras de las predicciones
questions:
- q: "¿Qué es la codificación one-hot y tienes que hacerla en Einstein Discovery?"
  a: Convierte cada valor de una columna de texto en su propia columna de sí o no, para que un modelo pueda usarla. Einstein Discovery lo hace por ti.
- q: "¿Cómo debes tratar los atípicos antes de crear un modelo?"
  a: Primero comprueba si son errores o reales. Tres ventas de 20 millones entre ventas de menos de 1 millón pueden distorsionar los promedios, así que puedes filtrarlas o darles un modelo aparte.
- q: "¿Qué es la asignación de campos al implementar un modelo?"
  a: Conectas cada entrada del modelo con un campo de Salesforce. Si faltan entradas o están mal asignadas, la puntuación pierde precisión.
links:
- title: 'Trailhead: conoce Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
**Preparar datos**
- **Campo derivado:** uno que creas, como una duración o una marca.
- **Nivel de detalle** (grain): lo que representa una fila.

**Construir**
- **Entrada y salida:** los campos que pueden influir y el resultado que quieres cambiar.
- **Variable categórica:** una columna de texto, llamada dimensión en CRM Analytics.
- **Feature:** una entrada del modelo. En una columna de texto, cada valor, como una región, cuenta como su propia feature.
- **Binning:** poner números en rangos.
- **Atípico** (outlier): un valor muy alejado del resto.
- **Indicador fuerte:** un campo que casi revela la respuesta.
- **Colinealidad:** dos entradas dicen casi lo mismo, como distrito y código postal.
- **Fuga de datos** (data leakage): una entrada contiene información de después del hecho.

**Usar**
- **Segmento:** un grupo de registros con su propio modelo.
- **Estado terminal:** el punto en que se conoce el resultado real, como una venta cerrada.

La gente suele confundir las dos últimas del segundo grupo. La colinealidad hace difícil separar las razones. La fuga hace que todo el modelo falle con registros nuevos.
