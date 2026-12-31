---
title: Cómo un lookup de varios valores trae datos hijos
nav: Cómo funciona
description: 'Un lookup de varios valores sube registros hijos al padre: los números se suman y el texto se vuelve una lista. Mira qué campos vale la pena tomar.'
lang: es
section: multi-value-fields
number: 2
slug: how-a-multi-value-lookup-works
icon: combine
permalink: "/es/multi-value-fields/how-a-multi-value-lookup-works/"
video: pjW57Q8pi70
start: 103.5
end: 278.8
moments:
- at: 103
  label: Sube detalles a un nivel superior
- at: 148
  label: Muchas filas se vuelven una
- at: 164
  label: El texto se lista, los números se suman
- at: 222
  label: Campos que engañan
- at: 250
  label: Cuándo usarlo
questions:
- q: "¿Qué pasa con los números y con el texto en un lookup de varios valores?"
  a: Los números de las filas que coinciden se suman en un solo valor. Los valores de texto se guardan juntos como un campo multivalor.
- q: "¿Por qué no debes subir un precio unitario con un lookup de varios valores?"
  a: Se sumarían los precios de todos los productos, y esa suma no tiene sentido. Toma solo números que se puedan sumar, como monto o cantidad.
links:
- title: 'Salesforce Developers: limitar campos multivalor'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-performance-multivalue-fields.html
---
Un lookup normal sube. Partes de los productos, el detalle, y agregas campos de la oportunidad, el padre. Un lookup de varios valores va al revés: partes de la oportunidad y agregas algo de sus productos.

Una oportunidad puede tener muchos productos, así que muchas filas deben volverse una. Esto es lo que pasa:

- **Los números se suman.** Tres montos de producto se vuelven un total.
- **El texto se junta.** Tres nombres de producto se vuelven un campo con tres valores.
- Las **fechas** no dan un resultado útil, así que déjalas fuera.

Conservas una fila por oportunidad y ganas un total desde abajo. Muchas veces eso te ahorra un segundo dataset en el dashboard.

Elige los números con cuidado. El monto total tiene sentido. El precio unitario no, porque tres precios sumados no describen nada, y aun así parece un número real en el dataset.

Usa el texto juntado solo para filtros. El consejo del propio Salesforce es no agrupar por un campo multivalor, porque es lento y el resultado no está definido.
