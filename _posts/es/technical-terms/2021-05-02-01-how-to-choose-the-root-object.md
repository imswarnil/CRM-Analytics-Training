---
title: Elige el objeto raíz de un dataset
nav: Objeto raíz
description: El objeto raíz decide qué significa una fila de un dataset de CRM Analytics. Empieza por el objeto más detallado y busca sus padres con lookup.
lang: es
section: technical-terms
number: 1
slug: how-to-choose-the-root-object
icon: git-branch
permalink: "/es/technical-terms/how-to-choose-the-root-object/"
video: gIba679YfL0
start: 33.3
end: 137.8
moments:
- at: 33
  label: "¿De qué trata este dataset?"
- at: 57
  label: Trae los campos de lookup
- at: 98
  label: La raíz decide el nivel de detalle
- at: 124
  label: Cuando no encuentras un objeto
questions:
- q: "¿Qué significa el nivel de detalle (grain) de un dataset?"
  a: Es lo que representa una fila, por ejemplo una oportunidad o una línea de producto. El objeto raíz lo define, y cada conteo y suma depende de él.
- q: Empiezas un dataset desde Account y no puedes agregar Opportunity. ¿Qué salió mal?
  a: Empezaste demasiado arriba. Las relaciones se siguen de hijo a padre, así que empieza en Opportunity y trae los campos de la cuenta.
---
Antes de crear un dataset, termina una frase: "Una fila de este dataset es un ...". La palabra del final es tu objeto raíz.

Si la pregunta de negocio trata de oportunidades, la raíz es Opportunity. Si trata de lo que se vendió, la raíz es el producto de la oportunidad. Desde la raíz subes con lookups a los padres y agregas sus campos, como el nombre de la cuenta, la industria y el propietario.

Esto te da el **nivel de detalle** (grain). Es difícil cambiarlo después, porque cada gráfico creado sobre el dataset depende de él.

Una señal útil: empiezas desde Account y no encuentras Opportunity en la lista. La lista muestra solo los padres del objeto que elegiste. Empezaste demasiado arriba, así que vuelve y comienza con el objeto de abajo.

Agrega ahora los campos de lookup que esperas necesitar. Puedes agregar un campo después en la receta o el dataflow, pero quien crea el dashboard no siempre tiene acceso a ellos.
