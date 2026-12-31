---
title: 'Predicado de seguridad: cada quien ve sus registros'
nav: Solo tus registros
description: Un predicado de seguridad es un filtro que corre en cada consulta. Compara el Id del propietario con el usuario conectado y cada quien ve sus filas.
lang: es
section: security
number: 3
slug: how-to-show-users-only-their-records
icon: user-lock
permalink: "/es/security/how-to-show-users-only-their-records/"
video: bMAmFPI1qLY
start: 280.2
end: 397.7
moments:
- at: 280
  label: Dónde vive el predicado
- at: 301
  label: Aprende de la app de ventas
- at: 326
  label: Un filtro fijo
- at: 338
  label: Solo los registros que son tuyos
- at: 367
  label: Quién ve qué fila
questions:
- q: "¿Cómo decide un predicado de seguridad qué filas recibe un usuario?"
  a: Es un filtro guardado en el dataset que se agrega a cada consulta. Una fila se devuelve solo si la condición es verdadera para el usuario que consulta.
- q: Cambiaste el predicado en el dataflow, pero nada cambió en el dataset. ¿Por qué?
  a: El predicado del trabajo se usa solo cuando el dataset se crea por primera vez. Después hay que editarlo en el propio dataset.
snippets:
- title: Solo el propietario ve la fila
  lang: text
  code: '''OwnerId'' == "$User.Id"

    '
- title: 'Un filtro fijo: todos ven un país'
  lang: text
  code: '''BillingCountry'' == "Hungary"

    '
links:
- title: 'Salesforce: guía de seguridad de Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Un predicado de seguridad es un filtro sobre el dataset que nadie puede desactivar. Cada lente y dashboard que lee el dataset lo recibe.

Para verlo o cambiarlo, edita el dataset y busca el campo del predicado de seguridad. Si tienes la app Sales Analytics, abre uno de sus datasets. Traen ejemplos que funcionan y de los que puedes aprender.

Hay dos tipos simples:

- **Un filtro fijo.** Todos ven solo ciertas filas, por ejemplo un país. Es poco común.
- **Propiedad del registro.** El `OwnerId` de la fila se compara con el Id de la persona conectada. Si eres dueño de dos oportunidades ves dos, y si no eres dueño de ninguna no ves ninguna.

El valor `$User.Id` se completa para cada usuario cuando corre la consulta, así que una línea sirve para todos.

Una trampa: cuando el dataset ya existe, un predicado nuevo en la receta o el dataflow no tiene efecto. Cámbialo en el dataset, y en el trabajo también.
