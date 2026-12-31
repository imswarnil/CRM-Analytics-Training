---
title: 'computeExpression: agrega un campo en un dataflow'
description: Agrega un nodo computeExpression y usa una sentencia case de SAQL para numerar las etapas de venta, así los gráficos las ordenan como vende tu equipo.
lang: es
section: dataflows
number: 4
slug: how-to-add-a-computed-field
nav: Campo calculado
icon: calculator
permalink: "/es/dataflows/how-to-add-a-computed-field/"
video: fiVVRLc58Yw
start: 704.5
end: 894.3
moments:
- at: 704
  label: Elige dónde va el nodo
- at: 750
  label: Ponle nombre y elige su origen
- at: 764
  label: Qué significa merge with source
- at: 790
  label: Escribe el campo de orden de etapas
- at: 846
  label: Prueba el SAQL antes de pegarlo
questions:
- q: "¿Qué hace Merge with source en un nodo computeExpression?"
  a: Activado, la salida tiene todos los campos de entrada más los nuevos. Desactivado, solo los campos nuevos pasan al siguiente nodo.
- q: "¿Por qué poner una sentencia case en el dataflow y no en el dashboard?"
  a: Se calcula una vez al cargar los datos, y cada lente y dashboard usa la misma regla. En el dashboard correría con cada consulta y estaría copiada en muchos lugares.
snippets:
- title: Numera las etapas de venta
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then "1. Qualification"
      when 'StageName' == "Needs Analysis" then "2. Needs Analysis"
      when 'StageName' == "Negotiation/Review" then "3. Negotiation"
      when 'StageName' == "Closed Won" then "4. Won"
      when 'StageName' == "Closed Lost" then "5. Lost"
      else "Other"
    end
links:
- title: 'Salesforce Ben: resumen de las transformaciones de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Un nodo computeExpression trabaja con una fila a la vez. Aquí agrega un número a cada nombre de etapa, porque los gráficos ordenan el texto por letra y no por el proceso de ventas.

1. Busca el último nodo antes del nodo register y recuerda su nombre. Lo necesitas en el paso siguiente.
2. Agrega un nodo compute expression y elige ese nodo como origen.
3. Deja **Merge with source** activado, o tus campos originales desaparecerán.
4. Agrega un campo, pon su tipo en Text y pega una expresión `case`.
5. Guarda.

Coloca el nodo después de cada augment cuyos campos uses. Un campo de la cuenta no existe antes de unir la cuenta.

El cuadro no revisa tu SAQL. Un error aparece solo cuando corre el dataflow. Prueba primero la expresión en el editor SAQL de una lente y luego cópiala.

Escribe siempre un `else`, para que una etapa que se agregue el año que viene igual reciba un valor.
