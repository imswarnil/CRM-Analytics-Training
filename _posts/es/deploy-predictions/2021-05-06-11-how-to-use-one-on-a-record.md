---
title: 'Usa una predicción en un registro: planea, cambia, guarda'
nav: Úsala en un registro
description: Un gerente planea gafas de sol para agosto, obtiene 497, cambia la promoción y ve 903. Guardar el registro escribe además la puntuación en su campo.
lang: es
section: deploy-predictions
number: 11
slug: how-to-use-one-on-a-record
icon: mouse-pointer-click
permalink: "/es/deploy-predictions/how-to-use-one-on-a-record/"
video: yS1hQtdjGr4
start: 2110.3
end: 2254.9
moments:
- at: 2110
  label: El campo guardado sigue vacío
- at: 2130
  label: Guarda el registro para guardar la puntuación
- at: 2155
  label: 'Un mejor ejemplo: una venta futura'
- at: 2193
  label: Deja vacía la cantidad
- at: 2205
  label: 497, con razones
- at: 2229
  label: Cambia la promoción a display
questions:
- q: La tarjeta muestra una puntuación, pero el campo de predicción del mismo registro está vacío. ¿Por qué?
  a: La tarjeta calcula su puntuación al abrirse la página. El campo se escribe cuando se guarda el registro o cuando corre un trabajo de puntuación, y aún no pasó ninguna de las dos cosas.
- q: "¿Por qué un registro terminado es un mal ejemplo para una demo de predicciones?"
  a: Su resultado ya se conoce, así que no queda nada que decidir. Usa un registro abierto o nuevo, donde un cambio todavía pueda afectar el resultado.
---
En un registro antiguo la tarjeta muestra 221. La cantidad real es 120, así que este modelo no es muy exacto. El campo de predicción sigue vacío en ese momento. Abre el registro para editarlo y guárdalo, aun sin cambios, y 221 se escribe en el campo.

Pero una venta antigua no es el uso real. Este sí:

1. Un gerente de Boston crea un registro para el próximo agosto: gafas de sol, un pequeño descuento, sin promoción. La cantidad queda vacía.
2. La tarjeta predice 497 y muestra las razones. Boston y agosto ayudan.
3. Sugiere otra promoción, display.
4. El gerente cambia la promoción y guarda. La predicción ahora es 903, y el campo tiene el mismo número.

Así el usuario recibe un número, una razón y algo que hacer, todo en la página donde ocurre el trabajo.

Diles que esto es una estimación. El modelo aprendió de ventas pasadas, y la promoción puede no funcionar tan bien la próxima vez.
