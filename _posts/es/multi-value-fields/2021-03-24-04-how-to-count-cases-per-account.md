---
title: Agrega a cada cuenta la cantidad de casos
nav: Casos por cuenta
description: Une casos con cuentas usando Look Up Multiple Values, registra el dataset y revisa el resultado. Las cuentas van a la izquierda y los casos a la derecha.
lang: es
section: multi-value-fields
number: 4
slug: how-to-count-cases-per-account
icon: sigma
permalink: "/es/multi-value-fields/how-to-count-cases-per-account/"
video: pjW57Q8pi70
start: 463.5
end: 716.2
moments:
- at: 463
  label: Cuentas a la izquierda, casos a la derecha
- at: 505
  label: Define las dos claves
- at: 560
  label: Elige Look Up Multiple Values
- at: 573
  label: Registra y ejecuta
- at: 633
  label: No agrupes por el texto juntado
- at: 675
  label: Revisa los números
questions:
- q: Usaste un lookup de un solo valor de cuentas a casos. ¿Qué mostraría el conteo de casos?
  a: Como máximo 1 en cada cuenta, porque solo se toma un caso coincidente. La operación de varios valores es la que los suma todos.
- q: Una cuenta no tiene casos. ¿Qué obtienes después del lookup y qué haces con eso?
  a: El campo queda vacío, no 0. Reemplaza el valor vacío con 0 en un paso posterior si quieres mostrarlo o calcular con él.
snippets:
- title: El lookup de varios valores como nodo de dataflow
  lang: json
  code: |
    "Add_Cases_To_Accounts": {
      "action": "augment",
      "parameters": {
        "operation": "LookupMultiValue",
        "left": "Load_Accounts",
        "left_key": ["Id"],
        "relationship": "Cases",
        "right": "Add_Case_Count",
        "right_key": ["AccountId"],
        "right_select": ["CaseCount"]
      }
    }
---
Ahora los casos suben a sus cuentas.

1. Agrega un nodo **augment**.
2. **Left** es el nodo de cuentas, con `Id` como clave.
3. **Right** es el nodo que agregó la marca de conteo, con `AccountId` como clave.
4. Llama a la relación `Cases`.
5. Toma del lado derecho solo el campo de conteo.
6. Pon la operación en **Look Up Multiple Values**.
7. Agrega un nodo **register**, ponle nombre al dataset y luego actualiza y ejecuta el dataflow.

Para revisarlo, explora el dataset nuevo, agrupa por nombre de cuenta y muestra la suma del conteo de casos. Compara dos o tres cuentas con Salesforce.

El paso 6 es el que hace que funcione. Con la operación predeterminada, Look Up Single Value, el trabajo termina sin error y cada cuenta muestra como máximo un caso.

En una receta haces esto con un nodo Join de tipo Lookup y su opción para varios valores. La regla de izquierda y derecha se mantiene: el objeto del que quieres una fila va primero.
