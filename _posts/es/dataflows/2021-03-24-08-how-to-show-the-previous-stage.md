---
title: Muestra la etapa anterior y el cambio de monto
description: 'Crea tres campos computeRelative: la etapa anterior, un estado de sube o baja y el cambio porcentual del monto. Luego registra el dataset y ejecútalo.'
lang: es
section: dataflows
number: 8
slug: how-to-show-the-previous-stage
nav: Etapa anterior y cambio
icon: trending-up
permalink: "/es/dataflows/how-to-show-the-previous-stage/"
video: fiVVRLc58Yw
start: 1514.8
end: 1776.6
moments:
- at: 1514
  label: Etapa anterior con un source field
- at: 1587
  label: Sube, baja o sin cambio con SAQL
- at: 1613
  label: Agrega un ícono de flecha al texto
- at: 1662
  label: Cambio porcentual del monto
- at: 1715
  label: Registra el dataset y ejecuta
questions:
- q: "¿Cuándo usas un source field y cuándo una expresión SAQL en computeRelative?"
  a: Usa un source field para copiar un valor de otra fila. Usa una expresión SAQL cuando comparas o calculas, por ejemplo current(Amount) menos previous(Amount).
- q: "¿Cómo escribes el cambio porcentual respecto a la fila anterior?"
  a: "(current(Amount) - previous(Amount)) / previous(Amount) * 100. Define un valor predeterminado para la primera fila, que no tiene monto anterior."
snippets:
- title: Estado y cambio porcentual
  lang: json
  code: |
    [
      {
        "name": "ChangeStatus",
        "label": "Change Status",
        "expression": {
          "saqlExpression": "case when current(Amount) > previous(Amount) then \"Up\" when current(Amount) < previous(Amount) then \"Down\" else \"No Change\" end",
          "type": "Text",
          "default": "No Change"
        }
      },
      {
        "name": "AmountChangePct",
        "label": "Amount Change %",
        "expression": {
          "saqlExpression": "(current(Amount) - previous(Amount)) / previous(Amount) * 100",
          "type": "Numeric",
          "scale": 2,
          "default": "0"
        }
      }
    ]
---
Cada campo de un nodo computeRelative es de uno de dos tipos.

**Source field.** Copias un valor tal cual. Para la etapa anterior, elige el campo de etapa, pon el desplazamiento en previous y usa "N/A" como predeterminado.

**Expresión SAQL.** Comparas o calculas. Envuelve cada campo en `current()` o `previous()`.

- El campo de estado es un `case`: más que antes es sube, menos que antes es baja y lo demás es sin cambio. Incluso puedes pegar un carácter de flecha en el texto.
- El campo de porcentaje toma la diferencia, la divide entre el monto viejo y la multiplica por 100. Pon el tipo en Numeric y elige cuántos decimales quieres.

El primer snapshot de cada venta no tiene monto anterior, así que define un valor predeterminado. El cero es fácil de usar en gráficos, pero también se ve como "sin cambio".

Termina con un nodo register, actualiza, ejecuta y revisa unas filas a mano.
