---
title: Renombra campos del dataset y define colores en una lente
nav: Etiquetas y colores
description: Usa el panel Fields para renombrar campos, elegir columnas predeterminadas y dar colores fijos a los valores, así cada gráfico nuevo empieza bien.
lang: es
section: explore-data
number: 4
slug: how-to-rename-fields-and-set-colors
icon: tags
permalink: "/es/explore-data/how-to-rename-fields-and-set-colors/"
video: G3NLtd5A1VM
start: 462.8
end: 736.4
moments:
- at: 462
  label: Qué cambia el panel Fields
- at: 505
  label: Los cambios que hay que hacer
- at: 545
  label: Define columnas predeterminadas
- at: 587
  label: Renombra dimensiones
- at: 640
  label: Dale a un valor su propio color
- at: 682
  label: No renombres valores aquí
questions:
- q: "¿Cómo cambias la etiqueta de un campo en todos los gráficos nuevos a la vez?"
  a: Abre el dataset en una lente, elige Fields, edita la etiqueta y guarda. Se guarda con el dataset, así que los gráficos nuevos y otros creadores también la reciben.
- q: Los usuarios quieren que el valor Customer diga Client. ¿Dónde lo cambias?
  a: En la receta, como un campo nuevo o modificado. Una etiqueta nueva en el panel Fields solo cambia lo que se muestra, así que filtros y SAQL siguen usando Customer y la gente se confunde.
---
Un dataset nuevo tiene etiquetas como `AccountId.Name`. El panel **Fields** de una lente permite arreglarlo para todos, porque los ajustes pertenecen al dataset y no a tu gráfico.

Vale la pena hacer tres cambios desde el principio:

1. **Columnas predeterminadas.** Elige los cuatro o cinco campos que la gente quiere en una tabla de valores, como cuenta, oportunidad, propietario y monto.
2. **Etiquetas.** Cambia `AccountId.Name` por "Account Name" y `OwnerId.Name` por "Rep Name".
3. **Colores.** Abre una dimensión, edita sus valores y da a cada uno importante un color fijo. Así "Customer" es el mismo verde en todos los gráficos.

Para esto necesitas permiso de edición sobre el dataset.

La misma pantalla también permite renombrar un valor, por ejemplo Customer a Client. Evítalo. Los datos conservan la palabra vieja, así que un filtro o una consulta siguen diciendo Customer mientras el gráfico dice Client. Cambia los valores en la receta.

Haz todo esto una vez, antes del primer dashboard. Después tendrías que limpiar gráfico por gráfico.
