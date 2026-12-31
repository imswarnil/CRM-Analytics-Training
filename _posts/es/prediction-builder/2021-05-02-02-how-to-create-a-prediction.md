---
title: Crea una predicción y elige un segmento
description: Empieza una predicción nueva en Setup, elige el objeto de Salesforce y usa un segmento para dejar fuera los registros cuya respuesta ya se conoce.
lang: es
section: prediction-builder
number: 2
slug: how-to-create-a-prediction
nav: Crea y segmenta
icon: target
permalink: "/es/prediction-builder/how-to-create-a-prediction/"
video: xnCiaQRCIX8
start: 125.7
end: 222.8
moments:
- at: 125
  label: Abre Prediction Builder en Setup
- at: 151
  label: Ponle nombre y elige el objeto
- at: 174
  label: Por qué usar un segmento
- at: 193
  label: Deja fuera los casos obvios
questions:
- q: "¿Qué es un segmento en Einstein Prediction Builder?"
  a: Un filtro que decide sobre qué registros trata la predicción. Los registros fuera del segmento no se usan para aprender y no reciben puntuación.
- q: "¿Cuándo crearías dos predicciones para la misma pregunta?"
  a: Cuando dos grupos se comportan muy distinto, como clientes nuevos y antiguos, y cada grupo tiene suficientes registros para aprender.
---
1. En Setup, abre Einstein Prediction Builder.
2. Crea una predicción nueva y dale un nombre claro. Aquí es "Will Pay Late".
3. Elige el objeto. Sirven objetos estándar y personalizados, y este es un objeto personalizado Invoice.
4. Decide si necesitas un segmento.

Un segmento es un filtro sobre los registros. Hay dos buenas razones para usarlo.

**Los grupos se comportan distinto.** Los clientes de dos estados o dos países pueden pagar de formas muy distintas. Puedes crear una predicción por grupo.

**La respuesta es obvia.** Algunos clientes pagan de forma automática, así que nunca se atrasan. No hay nada que predecir para ellos. Si los dejas, los resultados se ven mejores de lo que son, porque los casos fáciles siempre aciertan. En el ejemplo, solo se incluyen las facturas con el pago automático desactivado.

No recortes demasiado. Cada segmento necesita suficientes registros antiguos para aprender, así que empieza con todo el grupo salvo que tengas una razón para dividirlo.
