---
title: "¿Qué es la multicolinealidad? Un ejemplo con ventas"
nav: Multicolinealidad
description: Cada ejecutivo de cuenta trabaja en una región, así que las dos columnas cuentan lo mismo. Mira cómo se ve en una lente y por qué vuelve poco fiables.
lang: es
section: advanced-models
number: 6
slug: what-is-multicollinearity
icon: copy
permalink: "/es/advanced-models/what-is-multicollinearity/"
video: OIrIw3kVJ9c
start: 719.9
end: 884.2
moments:
- at: 719
  label: Un insight nuevo y fuerte
- at: 763
  label: Por qué a una ejecutiva le va tan bien
- at: 811
  label: La pista del 100%
- at: 824
  label: Compruébalo con una lente
- at: 849
  label: El problema tiene nombre
questions:
- q: "¿Qué es la multicolinealidad?"
  a: Dos o más columnas de entrada llevan casi la misma información. El modelo no puede saber cuál merece el efecto, así que los coeficientes por separado se vuelven inestables aunque la predicción siga siendo buena.
- q: "¿Cómo la encuentras antes de entrenar un modelo?"
  a: Agrupa una lente por las dos columnas. Si cada valor de una aparece con un solo valor de la otra, se superponen. En números, revisa su correlación.
snippets:
- title: "¿Cada ejecutivo vende en una sola región?"
  lang: saql
  code: |
    q = load "Opportunities_Appended";
    q = group q by ('Account_Executive', 'Region');
    q = foreach q generate 'Account_Executive' as 'Account_Executive', 'Region' as 'Region', count() as 'Deals';
    q = order q by ('Account_Executive' asc, 'Deals' desc);
    q = limit q 2000;
---
La historia nueva tiene un buen gráfico de ejecutivos de cuenta. Las personas con más ventas también están sobre el promedio, y una de ellas, McKenzie, es 12% mejor que el resto. Su gráfico why dice que es casi solo ella.

Luego aparece una pista. Germany es el 18% de todas las filas, pero el 100% de las filas de McKenzie. Ella vende solo ahí.

Para ver si eso pasa con todos, crea una lente:

1. Abre el dataset en Analytics Studio.
2. Haz un gráfico de barras agrupado por ejecutivo de cuenta.
3. Agrega la región como segundo grupo.

Cada persona tiene una región. Una región tiene varias personas. Así que la persona ya te dice la región, y las dos columnas pelean por explicar las mismas ventas ganadas. Por eso el efecto de Germany cambió tanto.

Deja una. La región es mejor para un plan por mercado. El ejecutivo de cuenta es mejor para el coaching, pero envejecerá mal cuando la gente cambie de puesto.
