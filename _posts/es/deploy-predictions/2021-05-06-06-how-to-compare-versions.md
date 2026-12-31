---
title: Compara versiones de un modelo antes de implementar
nav: Compara antes
description: Cambia un ajuste, ejecuta otra vez y pon dos versiones lado a lado. Mira R², MAE y los insights que cambiaron antes de decidir qué implementar.
lang: es
section: deploy-predictions
number: 6
slug: how-to-compare-versions
icon: git-compare-arrows
permalink: "/es/deploy-predictions/how-to-compare-versions/"
video: yS1hQtdjGr4
start: 1138.7
end: 1444.0
moments:
- at: 1138
  label: Funciones nuevas en la historia
- at: 1158
  label: Alertas y correlaciones en los ajustes
- at: 1184
  label: Historial de versiones
- at: 1197
  label: Elige un algoritmo o deja que escoja
- at: 1250
  label: 'Prueba: el modelo sin ciudad'
- at: 1313
  label: Dos modelos lado a lado
- at: 1376
  label: Qué insights cambiaron
questions:
- q: Dos versiones de un modelo usan filas distintas. ¿Qué debes tener presente al compararlas?
  a: Las métricas se miden sobre datos distintos, así que un número mejor puede significar solo filas más fáciles. Compara cómo rinde cada una en los registros que de verdad puntuarás.
- q: "¿Cómo decides que un modelo está listo para implementar?"
  a: La calidad basta para la decisión que apoya, las razones principales tienen sentido para el negocio y los últimos cambios no trajeron una mejora real.
---
No implementes la primera versión. Prueba algunos cambios y compara.

Los ajustes muestran las alertas: atípicos, un predictor muy fuerte, posibles duplicados. Ahí también puedes elegir otro algoritmo o dejar que la herramienta elija el mejor. Cada cambio crea una versión nueva, y el historial de versiones te devuelve a una vieja.

Como prueba, saca la ciudad, como sugiere la alerta. R² cae a más o menos 0.32, así que el modelo perdió mucho. La ciudad debe quedarse.

Hay dos formas de comparar:

- **Modelos.** Mira R², MAE y otras métricas de dos versiones lado a lado. Un R² más alto y un MAE más bajo son mejores.
- **Insights.** Mira qué gráficos cambiaron. Es útil tras un cambio pequeño, como quitar las filas sin promoción.

Mientras cambias columnas, también puedes recalcular las correlaciones sin una ejecución completa. Eso da una primera idea rápida.

Los botones se movieron desde el video, pero el trabajo es el mismo: cambiar, ejecutar, comparar.
