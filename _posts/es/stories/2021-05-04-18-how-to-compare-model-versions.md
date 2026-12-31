---
title: 'Compara versiones de modelo: un buen cambio y uno malo'
nav: Compara dos cambios
description: Quitar atípicos bajó el error promedio de 129 a 85. Quitar ciudad lo subió a 164. Mira cómo probar un cambio a la vez y volver atrás.
lang: es
section: stories
number: 18
slug: how-to-compare-model-versions
icon: git-compare
permalink: "/es/stories/how-to-compare-model-versions/"
video: N1Z7GYS16Ug
start: 1852.0
end: 2075.7
moments:
- at: 1852
  label: La versión sin outliers
- at: 1878
  label: R² y MAE bajan los dos
- at: 1934
  label: No toda alerta tiene razón
- at: 1987
  label: Las ventas grandes piden su modelo
- at: 2031
  label: 'Sin ciudad: mucho peor'
- at: 2048
  label: Vuelve a una versión anterior
questions:
- q: "¿Por qué cambiar solo un ajuste entre dos versiones de un modelo?"
  a: Si cambias dos cosas y la calidad se mueve, no sabes cuál lo hizo. Un cambio por versión da una respuesta clara.
- q: "¿Qué debes anotar en cada versión de un modelo?"
  a: Qué cambiaste, por qué, la cantidad de filas y las métricas principales. Sin notas, una lista de versiones es difícil de usar un mes después.
---
Dos alertas, dos pruebas, dos resultados distintos.

**Prueba 1: sin filas sobre 1,100.** Se pierde solo una pequeña parte de las filas. R² baja un poco, pero el MAE cae de 129 a 85. El R² más bajo es más honesto, porque los valores extremos ya no lo ayudan. Vale la pena conservar este cambio.

**Prueba 2: sin la columna ciudad.** La herramienta había avisado que la ciudad es un predictor fuerte. Sin ella, R² cae mucho y el MAE sube a 164. La ciudad era una razón real, no una fuga. Este cambio se descarta.

Puedes volver atrás en el historial de versiones o borrar la versión mala.

Recuerda qué significa la primera prueba para los usuarios. El modelo ahora solo conoce ventas de hasta 1,100. Para las más grandes necesitas un segundo modelo.

Espera muchas rondas como esta. Cambia una cosa, ejecuta, compara, decide. Las alertas te dicen qué probar, y las métricas si ayudó.
