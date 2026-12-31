---
title: Por qué los datasets unidos muestran totales erróneos
nav: Totales tras unir
description: Las filas unidas repiten montos, así que una suma simple los duplica. Mira el error en una lente y aprende a obtener otra vez el total correcto.
lang: es
section: datasets
number: 17
slug: why-totals-are-wrong-after-a-join
icon: copy-x
permalink: "/es/datasets/why-totals-are-wrong-after-a-join/"
video: y75FIZalPHU
start: 1630.2
end: 1951.4
moments:
- at: 1630
  label: El caso a favor de los lookups
- at: 1717
  label: Frank explora un dataset limpio
- at: 1756
  label: La misma pregunta, número equivocado
- at: 1793
  label: Los dos datasets lado a lado
- at: 1866
  label: Agrupa por oportunidad, usa el promedio
- at: 1905
  label: Mejor una tabla comparativa
questions:
- q: Los ingresos del dashboard son más altos que en Salesforce. ¿Cuál es una causa probable?
  a: Filas repetidas tras una unión. Compara el conteo de filas con el conteo único de ID de oportunidad y luego corrige el nivel de detalle en la receta o quita los duplicados en la consulta.
- q: "¿Cómo sumas bien un monto cuando las filas se repiten?"
  a: Primero reduce los datos a una fila por oportunidad, con el promedio o el máximo del monto, y suma esos valores. Mejor aún, usa un dataset con una fila por oportunidad.
snippets:
- title: Cuenta el monto de cada oportunidad una vez
  lang: saql
  code: |
    q = load "Opps_With_Cases";
    q = group q by ('AccountId', 'OppId');
    q = foreach q generate 'AccountId' as 'AccountId', 'OppId' as 'OppId', avg('Amount') as 'Amount';
    q = group q by 'AccountId';
    q = foreach q generate 'AccountId' as 'AccountId', sum('Amount') as 'Amount';
---
Piensa en Frank, un usuario de ventas que explora los datos por su cuenta. En un dataset con una fila por oportunidad agrupa por cuenta, suma el monto y lee 1,500 para la cuenta 1. Es correcto: 500 más 1,000.

Dale el dataset que une oportunidades con casos y los mismos clics muestran 3,000. Cada oportunidad está guardada dos veces porque la cuenta tiene dos casos. No aparece ningún aviso, y Frank no tiene motivo para dudar del número.

Para arreglarlo en una lente, debe agrupar por cuenta y por oportunidad y tomar el monto promedio en lugar de la suma. Así cada oportunidad queda bien, pero todavía tiene que sumarlas. Una tabla comparativa o SAQL puede terminar el trabajo. La mayoría de los usuarios no llegará tan lejos.

Por eso los datasets base deben usar lookups. Así las preguntas simples tienen respuestas simples y correctas.

Prueba un dataset nuevo como lo haría Frank: una suma, un grupo, comparado con un informe de Salesforce. Si difieren, busca filas repetidas.
