---
title: 'Dataset builder o receta: planea tu dataset'
nav: Planea el objeto raíz
description: Elige entre el dataset builder y una receta, y luego el objeto del que trata tu dataset. Esa primera elección decide qué significa cada fila.
lang: es
section: datasets
number: 4
slug: dataset-builder-or-recipe
icon: git-branch
permalink: "/es/datasets/dataset-builder-or-recipe/"
video: "-0mp2mUjyVI"
start: 703.6
end: 943.6
moments:
- at: 703
  label: Dos herramientas para datos de Salesforce
- at: 748
  label: Lo que el builder resuelve por ti
- at: 789
  label: Empieza por las preguntas de negocio
- at: 857
  label: Elige el objeto de partida
- at: 901
  label: Por qué una cuenta no alcanza las oportunidades
questions:
- q: "¿Con qué objeto empiezas cuando creas un dataset?"
  a: Con el objeto del que trata el dataset, en el nivel de detalle más bajo que necesites. Para preguntas de oportunidades empieza en Opportunity y sube a Account y User.
- q: "¿Qué hace el dataset builder que una receta no hace?"
  a: Lee las relaciones en Salesforce y ofrece los objetos padre con las claves ya relacionadas. Escribe sus pasos en un dataflow. En una receta eliges tú los objetos y revisas las claves de unión.
---
Dos herramientas pueden combinar objetos de Salesforce. El **dataset builder** conoce las relaciones de tu org y sugiere el siguiente objeto, y guarda sus pasos en un dataflow. Una **receta** es un lienzo visual donde eliges los objetos y dices cómo se conectan. El trabajo nuevo va en recetas, pero el builder es una buena forma de aprender cómo se relacionan los objetos.

Uses la que uses, primero planea. Anota las preguntas que hace la gente: ¿cuánto cerró cada propietario, en qué industria, en qué estado? Esas preguntas te dicen el tema y los campos.

Luego elige el objeto raíz, lo que representa una fila. Para preguntas de ventas es la oportunidad. Desde ahí subes con lookups a su cuenta y a su propietario, porque cada oportunidad tiene una de cada uno.

Empezar por el extremo equivocado es el error clásico. Una cuenta está por encima de sus oportunidades, así que un lookup desde la cuenta no puede traerlas todas. Elige primero el objeto más bajo y avanza hacia arriba.
