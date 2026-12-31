---
title: Sintaxis de la filter string de un dashboard insertado
description: 'Escribe a mano la filter string de un dashboard insertado: nombre del dataset, campos, operador y valor del registro, para uno o varios datasets.'
lang: es
section: embed-dashboards
number: 5
slug: how-to-write-a-filter-string
nav: Sintaxis del filtro
icon: braces
permalink: "/es/embed-dashboards/how-to-write-a-filter-string/"
video: keuwXKOcp1g
start: 643.4
end: 773.1
moments:
- at: 643
  label: 'Repaso: colocar, filtrar, repetir'
- at: 671
  label: Página de registro o pestaña aparte
- at: 708
  label: La sintaxis manual
- at: 727
  label: Comillas en Lightning y en Classic
- at: 750
  label: Agrega un segundo dataset
questions:
- q: "¿Qué partes necesita la filter string de un dashboard insertado?"
  a: El nombre de API del dataset, el campo de ese dataset, un operador y el valor del registro, como $Id. Cada dataset tiene su propia entrada en el objeto datasets.
- q: "¿Cuál es la diferencia entre un filtro y una selección en la cadena?"
  a: Un filtro quita todas las demás filas, así que el usuario ve solo esos datos. Una selección resalta el valor en un dashboard que conserva todos los datos, así que puede cambiarlo.
snippets:
- title: Un dataset, página Lightning
  lang: text
  code: "{'datasets': {'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]}}\n"
- title: Dos datasets, página Lightning
  lang: text
  code: |
    {'datasets': {
      'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}],
      'Cases': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]
    }}
---
Primero el repaso: pon el componente en la página, elige el dashboard y agrega un filtro para cada dataset. También puedes dar a un dashboard su propia pestaña en una app, pero entonces no hay registro por el cual filtrar.

El filter builder basta casi siempre. Necesitas la **filter string** cuando el builder no puede expresar lo que quieres. Tiene cuatro partes:

1. el nombre de API del dataset
2. el campo de ese dataset
3. el operador
4. el valor del registro, escrito con signo de dólar, como `$Id`

Para más datasets, agrega una coma después del corchete de cierre del primero y escribe el siguiente igual, dentro de las mismas llaves.

El error casi siempre es pequeño: un corchete que falta, una etiqueta usada en lugar de un nombre de API o las comillas equivocadas. El video usa comillas simples en Lightning y dobles en Classic. Créala con un dataset, pruébala y luego agrega el siguiente.
