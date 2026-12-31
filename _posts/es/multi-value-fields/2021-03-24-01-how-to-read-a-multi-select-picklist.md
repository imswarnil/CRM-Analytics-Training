---
title: Lee una lista de selección múltiple en un dataset
nav: Selección múltiple
description: Marca una lista de selección múltiple como multivalor y define su separador, para que CRM Analytics cuente cada opción y no todo el texto como un valor.
lang: es
section: multi-value-fields
number: 1
slug: how-to-read-a-multi-select-picklist
icon: list-checks
permalink: "/es/multi-value-fields/how-to-read-a-multi-select-picklist/"
video: pjW57Q8pi70
start: 3.5
end: 101.6
moments:
- at: 3
  label: De dónde vienen estos campos
- at: 43
  label: Edita el campo en el dataflow
- at: 77
  label: Define el separador
questions:
- q: Un gráfico por una lista de selección múltiple muestra barras como "Email;Phone". ¿Cómo lo corriges?
  a: Indica a CRM Analytics que el campo es multivalor y da el separador, un punto y coma en las listas de Salesforce. Así cada opción es un valor propio.
- q: "¿Por qué un gráfico agrupado por un campo multivalor puede sumar más que el total?"
  a: Un registro con dos opciones se cuenta una vez en cada opción. Las barras son correctas una por una, pero no puedes sumarlas entre sí.
snippets:
- title: Un campo multivalor en el nodo digest de un dataflow
  lang: json
  code: |
    "Load_Accounts": {
      "action": "sfdcDigest",
      "parameters": {
        "object": "Account",
        "fields": [
          { "name": "Id" },
          { "name": "Name" },
          {
            "name": "Interests__c",
            "isMultiValue": true,
            "multiValueSeparator": ";"
          }
        ]
      }
    }
links:
- title: 'Salesforce Developers: campos multivalor en SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-multivalue.html
---
Algunos campos guardan más de un valor en un registro: una lista de selección múltiple, una lista de miembros de un equipo o una columna de CSV con nombres separados por comas.

Sin ayuda, CRM Analytics lee ese campo como un solo texto largo. "Customer;Partner" se vuelve un valor propio, junto a "Customer" y "Partner", y un filtro por Customer no encuentra ese registro.

El arreglo se hace donde se lee el objeto, en el dataflow:

1. Abre el nodo digest del objeto.
2. Ve a los campos seleccionados y edita el que quieras.
3. Márcalo como multivalor.
4. Escribe el separador. En las listas de selección múltiple de Salesforce es un punto y coma.

Ahora un registro con dos opciones aparece en las dos. Si un registro dice "Customer" y otro dice "Customer;Client", un conteo de Customer da dos.

El creador simple de datasets no tiene este ajuste, así que necesitas el editor de dataflows. Revisa el separador con un registro real, porque uno equivocado no da error y los textos largos simplemente se quedan.
