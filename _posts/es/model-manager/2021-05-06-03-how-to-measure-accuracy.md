---
title: 'App Einstein Accuracy Analytics: predicho vs. real'
nav: App de precisión
description: Crea la app de precisión desde Model Manager para comparar resultados predichos y reales. Mira qué debe estar listo y por qué se olvida este paso.
lang: es
section: model-manager
number: 3
slug: how-to-measure-accuracy
icon: gauge
permalink: "/es/model-manager/how-to-measure-accuracy/"
video: CMAFDfxLQLc
start: 298.4
end: 450.2
moments:
- at: 298
  label: Cuándo aparece Analyze Accuracy
- at: 313
  label: La app crea un dashboard
- at: 341
  label: Encuentra la página de ayuda
- at: 392
  label: Planea la vida después de publicar
questions:
- q: "¿Qué debe estar listo antes de crear la app de precisión?"
  a: Un modelo activo, registros puntuados, campos del modelo asignados al objeto de Salesforce y permisos para crear la app. También necesitas un estado terminal, o no hay con qué comparar.
- q: "¿Cómo decidirías que un modelo necesita reentrenarse?"
  a: Acuerda una precisión mínima antes de publicar y sigue la tendencia. Una semana floja puede ser casualidad, pero una caída constante o muchos valores nunca vistos indican que es hora de reentrenar.
links:
- title: Administrar modelos de Einstein Discovery en el mundo real
  url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
**Analyze Accuracy** crea una app de analítica desde una plantilla. Su dashboard compara el campo predicho con el campo real en los registros que ya llegaron a su estado terminal.

Si no ves la opción, revisa estos puntos:

1. La predicción tiene un modelo activo.
2. Se puntuó al menos un registro.
3. Los campos del modelo están asignados al objeto de Salesforce.
4. Tienes los permisos para crear la app.

Las instrucciones están muy adentro de Salesforce Help. Busca ahí "Accuracy Analytics App" en lugar de ir haciendo clic por el menú, porque el menú cambió desde el video.

Los planes de proyecto suelen dejar fuera esta parte. Los equipos dedican su tiempo a la calidad del modelo antes del lanzamiento, y después nadie revisa las puntuaciones. Pon en el plan una revisión mensual y asígnale un responsable. Puede hacerla un administrador de analítica, porque los datos de puntuación y el dashboard ya están en la misma plataforma.
