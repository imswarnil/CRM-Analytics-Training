---
title: Agrega una marca de conteo a los casos en un dataflow
nav: Marca de conteo
description: Dale a cada caso un campo con el valor 1. Cuando los casos se suman en su cuenta, la suma de esos unos es la cantidad de casos.
lang: es
section: multi-value-fields
number: 3
slug: how-to-add-a-count-flag
icon: list-plus
permalink: "/es/multi-value-fields/how-to-add-a-count-flag/"
video: pjW57Q8pi70
start: 278.6
end: 463.5
moments:
- at: 278
  label: 'La meta: casos por cuenta'
- at: 319
  label: Carga cuentas y casos
- at: 361
  label: Agrega una compute expression
- at: 402
  label: Por qué el valor siempre es 1
- at: 444
  label: Escala, predeterminado y guardar
questions:
- q: "¿Cómo cuentas registros hijos si un lookup solo puede sumar números?"
  a: Agrega a cada fila hija un campo numérico con el valor 1. Al sumar los unos obtienes la cantidad de filas.
- q: "¿Cuál es la diferencia entre computeExpression y computeRelative en un dataflow?"
  a: computeExpression trabaja con los campos de una fila. computeRelative puede mirar otras filas del mismo grupo, por ejemplo el valor anterior.
snippets:
- title: La marca como nodo de dataflow
  lang: json
  code: |
    "Add_Case_Count": {
      "action": "computeExpression",
      "parameters": {
        "source": "Load_Cases",
        "mergeWithSource": true,
        "computedFields": [
          {
            "name": "CaseCount",
            "label": "Case Count",
            "type": "Numeric",
            "precision": 18,
            "scale": 0,
            "defaultValue": "1",
            "saqlExpression": "1"
          }
        ]
      }
    }
---
La meta es un dataset de cuentas en el que cada cuenta sepa cuántos casos tiene. El lookup puede sumar números, pero no puede contar, así que primero le damos algo que sumar.

1. Crea un dataflow nuevo.
2. Agrega un nodo **edgemart** que cargue el dataset Accounts y otro para Cases. Los dos vienen de la app Sales Analytics. Busca por el nombre de API, que puede ser distinto de la etiqueta.
3. Agrega un nodo **computeExpression** con los casos como origen.
4. Agrega un campo numérico, por ejemplo `CaseCount`, con la expresión `1`.
5. Pon la escala en 0 y el valor predeterminado en 1, y guarda.

Ahora cada fila de caso lleva un uno. Si la cuenta A1 tiene tres casos, tres unos se juntan en A1 y dan tres.

En una receta puedes hacer lo mismo con un campo de fórmula, o saltarte la marca y usar un nodo **Aggregate** que cuente las filas por cuenta.
