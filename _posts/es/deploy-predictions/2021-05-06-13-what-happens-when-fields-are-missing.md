---
title: Qué pasa cuando faltan campos en una predicción
nav: Valores faltantes
description: Igual recibes una puntuación si falta un valor, pero es menos fiable. Mira cómo usar campos del registro padre y por qué cada campo debe asignarse.
lang: es
section: deploy-predictions
number: 13
slug: what-happens-when-fields-are-missing
icon: unlink
permalink: "/es/deploy-predictions/what-happens-when-fields-are-missing/"
video: rrJG90wzjqw
start: 27.5
end: 135.0
moments:
- at: 27
  label: Las otras dos formas de usarla
- at: 39
  label: Varios modelos, una predicción
- at: 55
  label: Usa campos de un registro padre
- at: 69
  label: Una puntuación sin todos los valores
- at: 113
  label: Dónde están las flechas
questions:
- q: "¿Cómo puedes ver que una predicción se hizo sin algunos campos?"
  a: En la respuesta de la API, los avisos de importación listan las columnas faltantes. En la predicción en Model Manager, los avisos también señalan columnas que no se llenan.
- q: Un modelo de oportunidades necesita la industria de la cuenta. ¿Copias el campo a la oportunidad?
  a: No. En la asignación de campos puedes ir de la oportunidad a su cuenta padre y elegir ahí la industria.
---
Ya usaste la predicción en una página de registro. Siguen los datasets y la API. Antes, una regla vale para los tres: la predicción es tan buena como los valores que recibe.

Imagina que preguntas a un colega cuánto vas a vender. Le dices la ciudad y el producto, pero no el mes ni el descuento. Igual te dará un número. Solo que será más débil. Einstein Discovery se comporta igual. No se detiene con un error, así que puede que nadie lo note.

Para evitarlo:

- Asigna cada columna del modelo a un campo.
- Usa campos de registros relacionados. En la pantalla de asignación, una flechita junto a un campo abre el objeto padre. Desde una oportunidad llegas a la cuenta y sus campos.
- Toma de un dataset extra los valores que no están en Salesforce.

Si tienes varios modelos bajo una predicción, revísalo en cada uno. Pueden usar columnas distintas.
