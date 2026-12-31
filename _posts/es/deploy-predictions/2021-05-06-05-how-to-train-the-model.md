---
title: 'Entrena el modelo: tiempo, sesgo y demasiadas columnas'
nav: Entrena sin tu sesgo
description: Ahorra tiempo con una primera ejecución solo de insights, deja que la herramienta elija las columnas y aprende qué hacer con demasiadas.
lang: es
section: deploy-predictions
number: 5
slug: how-to-train-the-model
icon: timer
permalink: "/es/deploy-predictions/how-to-train-the-model/"
video: yS1hQtdjGr4
start: 931.3
end: 1138.7
moments:
- at: 931
  label: 'Meta: más piezas, nunca menos de cero'
- at: 954
  label: Lo que registra el dataset
- at: 1006
  label: Solo insights con datos grandes
- at: 1057
  label: La ejecución completa tarda más
- at: 1083
  label: Deja fuera tu opinión
- at: 1095
  label: Más de 50 columnas
questions:
- q: "¿Por qué es arriesgado quitar una columna porque crees que no importa?"
  a: Tu opinión no es evidencia, y puedes ocultar una causa real. Deja la columna, mira lo que encuentra el modelo y decide con las métricas.
- q: Tu dataset tiene 200 columnas. ¿Cómo empiezas?
  a: Usa la selección automática para tener un primer grupo de columnas. Luego revisa la lista con alguien que conozca el proceso y cambia las que no tengan sentido.
---
Los ajustes son los de antes: maximizar la cantidad diaria, con valores de cero o más. Tres consejos ahorran tiempo y problemas.

**Empieza pequeño con datos grandes.** Una ejecución completa puede tardar desde unos minutos hasta una hora. En la primera a menudo hallarás algo que corregir, y vuelves a esperar. Así que elige solo insights, limpia las columnas y deja la ejecución completa para después. Las pantallas cambiaron desde 2021, pero las primeras pruebas cortas siguen siendo buena idea.

**No elijas columnas por intuición.** Puedes creer que el descuento no tiene efecto. Déjalo y que respondan los datos. Tu propia creencia también es un sesgo.

**Cuida el número de columnas.** El video menciona un máximo de 50; la lista actual de límites de Salesforce da solo un mínimo de 3. Si seleccionas a mano entre 200 columnas, debes reducir la lista tú mismo antes de ejecutar. Con la opción automática la herramienta hace una primera selección y tú la corriges después.

Alguien del negocio debe leer igual la lista final.
