---
title: Prueba un plan de ventas en la página Predictions
nav: Prueba un plan de ventas
description: Ingresa ciudad, mes y producto en la página Predictions, marca el descuento como algo que puedes cambiar y compara las opciones sugeridas.
lang: es
section: stories
number: 14
slug: how-to-test-a-sales-plan
icon: wand-sparkles
permalink: "/es/stories/how-to-test-a-sales-plan/"
video: N1Z7GYS16Ug
start: 895.3
end: 1050.8
moments:
- at: 895
  label: What-if dentro del modelo
- at: 942
  label: Boston, mayo, camisetas
- at: 958
  label: Marca el descuento como modificable
- at: 970
  label: Tres descuentos para elegir
- at: 1010
  label: 811 contra los promedios usuales
- at: 1027
  label: Las razones del número
questions:
- q: "¿Por qué a veces una predicción no muestra ninguna mejora sugerida?"
  a: Los campos que marcaste como modificables ya tienen su mejor valor, o ningún otro sube bastante el resultado. También puede ser que no marcaste ninguno.
- q: "¿Cómo usas la página Predictions para mostrar un modelo al negocio?"
  a: Ingresa dos o tres casos que conozcan bien y compara el resultado con su experiencia. Si una razón les suena mal, revisa los datos antes de implementar.
---
No necesitas implementar un modelo para probarlo. La página Predictions funciona como la tarjeta que los usuarios verán después, pero solo dentro del modelo.

1. Elige los valores que conoces. En el ejemplo: Boston, mayo, camisetas (jerseys), sin promoción.
2. Marca el descuento como un valor que puedes cambiar.
3. Lee la predicción. Son 811 piezas.
4. Mira las sugerencias. Un descuento de 5%, 10% o 20% subiría el número, y cada opción muestra cuánto.

Elige 10% y la predicción sube. No aparecen más sugerencias, porque no queda nada mejor para ese campo.

¿811 es mucho? Compáralo con promedios que conoces: 335 en todas las filas y unas 800 en Boston. Así que es un resultado normal para una ciudad fuerte.

La página también lista las razones principales de cada predicción. Es una buena forma de mostrar la idea a un gerente antes de que algo aparezca en Salesforce. Las opciones son estimaciones de ventas pasadas, no una promesa.
