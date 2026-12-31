---
title: "¿Enlazar a otro dashboard o usar un binding?"
description: Connect Data Sources no sirve si un campo existe en un solo dataset. Enlaza a un segundo dashboard para el detalle o escribe un binding si no hay salida.
lang: es
section: connect-datasets
number: 4
slug: link-or-binding
nav: Enlace o binding
icon: git-branch
permalink: "/es/connect-datasets/link-or-binding/"
video: ohWr_sTvH3c
start: 511.9
end: 674.7
moments:
- at: 511
  label: Cuando las conexiones no bastan
- at: 528
  label: Pregunta de qué trata el dashboard
- at: 541
  label: Agrega un enlace a un dashboard de productos
- at: 576
  label: El campo debe estar en ambos datasets
- at: 603
  label: Los bindings son la vía avanzada
- at: 642
  label: Qué dashboard responde la pregunta
questions:
- q: "¿Cuándo usas un binding en lugar de Connect Data Sources?"
  a: Cuando la interacción es más que relacionar el mismo campo en dos datasets. Por ejemplo, cambiar una agrupación o una medida, o usar el resultado de una consulta como filtro en otra.
- q: "¿Por qué un clic en la familia de producto no puede filtrar un gráfico de oportunidades con una conexión?"
  a: La familia de producto pertenece a las líneas de producto, no a la oportunidad. El dataset de oportunidades no tiene ese campo, así que no hay nada que relacionar.
- q: "¿Cuál es el costo de usar muchos bindings?"
  a: Viven en el código del dashboard, así que un administrador no puede verlos ni cambiarlos fácilmente, y renombrar una consulta puede romperlos. Usa un ajuste estándar o un enlace si basta.
snippets:
- title: Filtrar una consulta por una selección en otra
  lang: saql
  code: |
    q = load "OpportunityProducts";
    q = filter q by {{column(Industry_1.selection, ["Industry"]).asEquality("Account.Industry")}};
    q = group q by 'Product_Family';
    q = foreach q generate 'Product_Family' as 'Product_Family', sum('TotalPrice') as 'Total';
    q = order q by 'Total' desc;
---
Las conexiones hasta ahora van en un sentido: eliges un campo de la oportunidad y los productos lo siguen. Luego un usuario quiere lo contrario, hacer clic en una familia de producto y filtrar todo lo demás. **Connect Data Sources** no puede hacerlo, porque el dataset de oportunidades no tiene familia de producto. Los productos son un nivel más detallado que las oportunidades.

Tienes dos opciones.

**Enlaza a otro dashboard.** Agrega un widget de enlace llamado Go to products y apúntalo a un dashboard creado sobre el dataset de productos. Ese dataset también tiene la industria, el estado y los nombres, así que sus gráficos se filtran entre sí. Un administrador puede mantenerlo sin código.

**Escribe un binding.** Un binding pasa una selección o un resultado de una consulta a otra. Puede hacer este trabajo, pero alguien tiene que entenderlo y mantenerlo.

Pregunta de qué trata el dashboard. Si la pregunta empieza por un producto, va en el dashboard de productos. Elige primero el enlace y usa un binding solo cuando los usuarios de verdad deban quedarse en una sola página.
