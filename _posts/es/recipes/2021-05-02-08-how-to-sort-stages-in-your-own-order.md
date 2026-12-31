---
title: Ordena las etapas a tu manera con una receta
nav: Orden propio
description: Los gráficos ordenan las etapas de la A a la Z. Pon un número delante de cada etapa con una fórmula case y los embudos seguirán tu proceso de ventas.
lang: es
section: recipes
number: 8
slug: how-to-sort-stages-in-your-own-order
icon: list-ordered
permalink: "/es/recipes/how-to-sort-stages-in-your-own-order/"
video: RwAjt3m4uBU
start: 1431.8
end: 1592.2
moments:
- at: 1431
  label: Por qué de la A a la Z está mal en etapas
- at: 1465
  label: Abre una fórmula propia
- at: 1479
  label: Escribe una línea por cada etapa
- at: 1529
  label: Else atrapa las otras etapas
- at: 1569
  label: Revisa la columna nueva
questions:
- q: "¿Cómo muestras las etapas de venta en el orden del proceso en un gráfico?"
  a: Crea en la receta un campo que ponga un número delante de cada nombre de etapa, y agrupa y ordena por ese campo.
- q: "¿Por qué escribir 01 y no 1 delante de una etapa?"
  a: El campo es texto, así que se ordena carácter por carácter. Con diez o más valores, "10" iría antes que "2". Dos dígitos lo evitan.
snippets:
- title: Etapas con un número delante
  lang: text
  code: |
    case
      when StageName = 'Prospecting' then '01 - Prospecting'
      when StageName = 'Qualification' then '02 - Qualification'
      when StageName = 'Closed Won' then '03 - Closed Won'
      else '99 - Not mapped'
    end
---
Un embudo debe ir de la primera etapa a la última. Un gráfico no conoce tu proceso de ventas, así que ordena por letra o por tamaño.

El arreglo es un campo de texto nuevo con la posición delante del nombre: "01 - Prospecting", "02 - Qualification" y así. Ordenar ese campo de la A a la Z da el orden correcto en todas partes.

1. Selecciona la columna de etapa y abre **Custom Formula**.
2. Escribe un `case` con un `when` por cada etapa. Usa el nombre de API del campo, `StageName`, no su etiqueta.
3. Agrega un `else` para todo lo que no listaste.
4. Define el tipo de salida como texto, ponle nombre al campo y haz clic en Apply.

Copia los nombres de las etapas desde Setup de Salesforce. Una letra distinta manda las filas a `else`.

El punto débil es el mantenimiento. Si alguien agrega una etapa el año que viene, cae en "Other" hasta que edites la receta. Pon ahí una etiqueta clara, como "99 - Not mapped", para que el hueco se vea fácil.
