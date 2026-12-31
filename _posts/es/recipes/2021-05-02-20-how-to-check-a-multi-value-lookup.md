---
title: Revisa el resultado de un lookup de varios valores
nav: Revisa el resultado
description: 'Abre el dataset nuevo en una lente: una fila por cuenta, una suma para el conteo de casos y un filtro por número de caso. No agrupes por el multivalor.'
lang: es
section: recipes
number: 20
slug: how-to-check-a-multi-value-lookup
icon: scan-search
permalink: "/es/recipes/how-to-check-a-multi-value-lookup/"
video: r3jIhCy0wcw
start: 799.2
end: 1017.3
moments:
- at: 799
  label: Join, lookup y multivalor comparados
- at: 838
  label: El texto se lista, los números se suman
- at: 865
  label: Una fila por cada cuenta
- at: 892
  label: Suma el contador
- at: 917
  label: Agrupa por número de caso solo para probar
- at: 966
  label: Buenos y malos usos en un dashboard
questions:
- q: "¿Cómo demuestras que un lookup de varios valores no cambió el nivel de detalle?"
  a: Compara el conteo de filas antes y después. Luego agrupa por ID de cuenta y comprueba que cada cuenta siga teniendo una fila.
- q: 'En un dashboard, ¿qué debes hacer con un campo multivalor: agrupar o filtrar?'
  a: Filtrar. Elegir un número de caso encuentra rápido su cuenta. Agrupar por el campo en un dashboard en uso es lento.
---
Abre el dataset en una lente y haz tres revisiones.

1. **Filas.** Cuéntalas. El número debe ser igual a la cantidad de cuentas, aquí 1,001. Más filas significa que la unión repitió algo.
2. **Contador.** Suma el contador de casos por cuenta. Muestra cinco casos en una cuenta que aún tiene una sola fila.
3. **Lista.** Agrupa una vez por número de caso, como prueba. Ves los cinco números que pertenecen a la cuenta.

Lo que hizo el lookup depende del tipo de campo. Los números se sumaron. El texto se volvió una lista de valores. Deja las fechas fuera.

En un dashboard real, usa las partes baratas: cuenta las cuentas, suma el contador o filtra por un número de caso para hallar su cuenta. No agrupes un gráfico por la lista. Es lento, y cada cuenta aparece bajo cada uno de sus casos.

Un uso típico es un campo de equipo, donde varias personas trabajan en un registro.
