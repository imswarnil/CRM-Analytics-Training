---
title: Une objetos en una receta y guarda el dataset
nav: Une y guarda la salida
description: Conecta Opportunity con Account y User en una receta, corrige la clave equivocada que sugiere y agrega el nodo de salida que crea el dataset.
lang: es
section: datasets
number: 9
slug: how-to-join-objects-in-a-recipe
icon: combine
permalink: "/es/datasets/how-to-join-objects-in-a-recipe/"
video: "-0mp2mUjyVI"
start: 1883.9
end: 2336.2
moments:
- at: 1883
  label: Arrastra Account sobre Opportunity
- at: 1922
  label: Elige el tipo de unión
- at: 1951
  label: Revisa claves y prefijos
- at: 2035
  label: Corrige la clave equivocada de User
- at: 2090
  label: Agrega el nodo de salida
- at: 2155
  label: Guarda y ejecuta
- at: 2273
  label: Builder y receta comparados
questions:
- q: Una receta corre sin errores, pero no crea ningún dataset. ¿Qué falta?
  a: Un nodo de salida. Los pasos solo preparan datos dentro de la receta hasta que un nodo de salida los escribe en un dataset o en una conexión de salida.
- q: "¿Qué claves unen Opportunity con su propietario?"
  a: OwnerId en Opportunity e Id en User. Revísalo tú, porque una clave sugerida puede estar mal aunque la vista previa muestre filas.
- q: "¿Por qué los campos reciben un prefijo como Account después de una unión?"
  a: Dos objetos suelen compartir nombres de campo como Id y Name. El prefijo los distingue y muestra de dónde vino un campo.
---
Deja Opportunity como base, porque una fila debe seguir siendo una oportunidad.

1. Arrastra Opportunity y Account juntos en el lienzo y elige unirlos. Opportunity debe quedar a la izquierda.
2. Pon el tipo de unión en **Lookup**. Agrega campos de la cuenta sin agregar filas.
3. Revisa las claves: `AccountId` a la izquierda, `Id` a la derecha. Aplica.
4. Agrega User al resultado de la misma forma, con `OwnerId` a la izquierda.
5. Agrega un nodo **Output**, ponle nombre al dataset, elige su app y aplica.
6. Guarda y ejecuta la receta.

Lee cada vez las claves sugeridas. En el video, la receta relaciona el ID de la propia oportunidad con el ID del usuario, algo que nunca puede ser correcto. Nada te impide guardarlo; las columnas del propietario simplemente quedarían vacías.

Los campos del lado derecho reciben un prefijo, para que los nombres no choquen. Ocultar una columna en la vista previa no es lo mismo que quitarla del resultado.

Sin un nodo de salida, todo este trabajo se queda dentro de la receta.
