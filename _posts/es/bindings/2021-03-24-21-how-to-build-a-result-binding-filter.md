---
title: Crea un filtro con binding de result paso a paso
description: Crea la consulta oculta, agrega un filtro al gráfico destino como patrón y reemplaza sus valores por un binding al result de la consulta oculta.
lang: es
section: bindings
number: 21
slug: how-to-build-a-result-binding-filter
nav: Agrega el filtro
icon: list-tree
permalink: "/es/bindings/how-to-build-a-result-binding-filter/"
video: _PUHjhqmH9I
start: 189.6
end: 495.4
moments:
- at: 189
  label: Crea la consulta oculta
- at: 225
  label: Comprueba que un clic aún no hace nada
- at: 266
  label: Agrega un filtro como patrón
- at: 311
  label: Copia el filtro y quítalo
- at: 358
  label: Pégalo en la consulta correcta
- at: 399
  label: Escribe el binding
questions:
- q: En un filtro con binding de result, ¿qué nombre de campo va primero?
  a: El campo de la consulta que estás filtrando. El campo dentro de la función column pertenece a la consulta oculta, y los dos nombres pueden ser distintos.
- q: "¿Por qué agregar un filtro normal antes de escribir el binding?"
  a: El diseñador escribe el JSON correcto por ti. Luego solo reemplazas los valores y conservas los corchetes y el operador.
snippets:
- title: El filtro en el gráfico de oportunidades
  lang: json
  code: |
    "filters": [
      [
        "Name",
        "{{column(Result_Step_1.result, [\"Opportunity.Name\"]).asObject()}}",
        "in"
      ]
    ]
---
El JSON de un filtro es fácil de equivocar, así que deja que el diseñador escriba la primera versión.

1. Crea una consulta sobre el dataset de productos, agrupada por el nombre de la oportunidad. Llámala algo como `Result_Step` y déjala fuera de la página.
2. Abre el gráfico destino, agrega un filtro por nombre de oportunidad y elige cualquier valor.
3. Abre el JSON y copia la parte `filters` de esa consulta.
4. Cancela, para que no se guarde el filtro de prueba.
5. Abre el JSON otra vez, busca la consulta destino y pega el filtro.
6. Reemplaza la lista de valores por el binding.

Mira los dos nombres de campo. En el dataset de oportunidades el campo es `Name`. En el de productos la misma información es `Opportunity.Name`. El primero es el campo que filtras y el segundo, de donde vienen los valores.

El ID de registro de la oportunidad sería un campo más seguro que el nombre si lo tienes, porque dos oportunidades pueden llamarse igual.
