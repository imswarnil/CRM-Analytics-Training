---
title: 'Filtro SAQL: no contiene'
description: En el video, el menú de filtros tiene contains pero no lo contrario. Define contains, abre SAQL y pon un signo de exclamación antes de la condición.
lang: es
section: saql
number: 12
slug: how-to-filter-does-not-contain
nav: No contiene
icon: ban
permalink: "/es/saql/how-to-filter-does-not-contain/"
video: i0cy9wol9Oo
start: 529.0
end: 667.9
moments:
- at: 529
  label: El filtro que falta
- at: 575
  label: Empieza con contains
- at: 601
  label: Inviértelo en SAQL
- at: 627
  label: Filtros null para medidas
questions:
- q: ¿Cómo excluyes en SAQL todas las etapas que contienen "Closed"?
  a: 'Pon un signo de exclamación antes de la condición entre paréntesis: !(''StageName'' matches "Closed").'
- q: "¿El operador matches distingue mayúsculas?"
  a: No. Encuentra el texto en cualquier parte del valor, sin importar las mayúsculas. No admite comodines ni la búsqueda de un solo carácter.
snippets:
- title: Todo menos las coincidencias
  lang: saql
  code: |
    q = load "accounts";
    q = filter q by !('Industry' matches "en");
    q = group q by 'Industry';
    q = foreach q generate 'Industry' as 'Industry', count() as 'count';
links:
- title: 'Guía de SAQL: operadores de comparación'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.html
---
Quieres todas las industrias excepto las que tienen "en" en el nombre. El menú de filtros del video tiene equals, does not equal y contains. No tiene "does not contain".

Deja que el menú haga casi todo:

1. Agrega un filtro en industria con **contains** y tu texto.
2. Mira primero el resultado. Deberías ver solo lo que quieres quitar, aquí Energy y Engineering.
3. Pasa al modo SAQL. El filtro usa la palabra `matches`.
4. Pon la condición entre paréntesis y un signo de exclamación delante.
5. Ejecuta la consulta y vuelve al gráfico.

El paso 2 vale la pena. Los textos cortos coinciden con más de lo que esperas. "en" también es parte de "Entertainment" y "Government". Si inviertes el filtro sin mirar, quitas filas que nadie echará de menos hasta más tarde.

Para números no necesitas SAQL. El menú de filtros ya tiene "is null" e "is not null".
