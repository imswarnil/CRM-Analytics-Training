---
title: 'asEquality: haz binding a un filtro en SAQL'
description: 'En una consulta SAQL, asEquality escribe toda la condición: el campo, el operador y los valores seleccionados. Mira cómo trata uno, muchos o ninguno.'
lang: es
section: bindings
number: 12
slug: how-to-filter-saql-with-asequality
nav: Filtra SAQL
icon: funnel
permalink: "/es/bindings/how-to-filter-saql-with-asequality/"
video: cTMxqvR6Txc
start: 1171.4
end: 1321.6
moments:
- at: 1171
  label: Una consulta SAQL se ve distinta
- at: 1210
  label: Cómo escribe SAQL un filtro
- at: 1238
  label: El nombre del campo no está en la consulta
- at: 1256
  label: asEquality escribe la condición
- at: 1288
  label: Funciones parecidas para grupos y orden
questions:
- q: "¿Qué devuelve asEquality con un valor y con varios?"
  a: Con un valor escribe field == value. Con una lista usa el operador in con todos los valores.
- q: "¿Qué hace asEquality cuando no hay ninguna fila seleccionada?"
  a: Escribe una condición que acepta todo, así que la consulta no se filtra. Si hay una fila seleccionada y su valor es null, filtra con is null.
- q: "¿Qué función hace binding al group by de una consulta SAQL?"
  a: asGrouping. Escribe un campo, o varios entre corchetes, en la forma que SAQL necesita.
snippets:
- title: Filtra por todas las etapas seleccionadas
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{column(Stage_1.selection, ["StageName"]).asEquality("StageName")}};
    q = group q by 'Account.Name';
    q = foreach q generate 'Account.Name' as 'Account.Name', count() as 'count';
- title: En qué se convierte el filtro
  lang: saql
  code: 'q = filter q by StageName in ["Prospecting", "Closed Won"];

    '
links:
- title: Interacciones de filtro
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-equality.html
---
En SAQL un filtro es una frase: `filter q by` un campo, un operador y los valores. El binding tiene que escribir esa frase, así que `asObject` no ayuda aquí.

`asEquality("StageName")` lo hace por ti. Le das el nombre del campo como argumento. La función agrega el operador y pone los valores en la forma correcta. Por eso no ves el nombre del campo en la consulta fuera del binding, lo que se ve raro la primera vez.

Lo que escribe depende de los datos:

- un valor de `cell`: campo igual a valor
- una lista de `column`: campo en la lista
- sin selección: una condición que deja pasar todas las filas

Otras partes de SAQL tienen una función del mismo tipo: `asGrouping`, `asOrder`, `asProjection`, `asRange` y `asDateRange`.

El argumento es el campo de la consulta que estás filtrando. Puede tener otro nombre que el campo de la consulta de origen, así que revisa ambos al copiar un binding.
