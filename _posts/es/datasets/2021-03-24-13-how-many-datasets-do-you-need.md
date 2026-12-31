---
title: "¿Cuántos datasets base necesitas?"
nav: Planea datasets base
description: Crea un dataset base por tema, como oportunidades, casos o cuentas. Mira por qué un solo dataset para todo deja registros fuera.
lang: es
section: datasets
number: 13
slug: how-many-datasets-do-you-need
icon: layers
permalink: "/es/datasets/how-many-datasets-do-you-need/"
video: y75FIZalPHU
start: 659.6
end: 868.2
moments:
- at: 659
  label: Un dataset por tema
- at: 697
  label: Deja que el builder muestre los niveles
- at: 740
  label: Ejemplo con cuatro objetos
- at: 791
  label: Cuentas sin oportunidades
- at: 833
  label: Agrega los casos como quinto tema
questions:
- q: "¿Por qué tener un dataset de cuentas si el de oportunidades ya tiene campos de la cuenta?"
  a: El de oportunidades solo conoce las cuentas que tienen una oportunidad. Para contar todas las cuentas o hallar las que no tienen ventas, necesitas una fila por cuenta.
- q: Tu org tiene productos, oportunidades, cuentas, usuarios y casos. ¿Cuántos datasets base planearías?
  a: Hasta cinco, uno por cada tema sobre el que la gente pregunta. Cada uno trae campos de sus padres. Crea solo los que responden una pregunta real.
---
No intentes meter toda la org en un dataset. Crea un dataset base por cada tema y dale a cada uno los campos de padre que pueda alcanzar.

Con productos, oportunidades, cuentas y usuarios, eso podría significar:

- **Productos**, con campos de oportunidad, cuenta y usuario
- **Oportunidades**, con campos de cuenta y usuario
- **Cuentas**, solas o con su propietario
- **Usuarios**

Los casos serían el quinto, con campos de cuenta y propietario.

¿Por qué dejar las cuentas aparte cuando el dataset de oportunidades las tiene? Porque ese dataset contiene solo cuentas con al menos una oportunidad. El día que alguien pida todos los clientes, incluidos los que nunca compraron, no podrá responder.

Si no conoces el modelo de datos, usa el dataset builder como mapa. Las relaciones que ofrece son los padres. Si el objeto que quieres no se ofrece, empezaste demasiado arriba.

En esta etapa no te preocupes por combinar temas. Decide después si eso va en una receta o en el dashboard.
