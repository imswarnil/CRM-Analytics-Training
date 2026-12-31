---
title: Usa dos datasets en un mismo dashboard
description: Agrega a un dashboard un gráfico de otro dataset y mira por qué no reacciona al hacer clic en los demás. Los datasets distintos no se filtran entre sí.
lang: es
section: connect-datasets
number: 1
slug: how-to-use-two-on-one-dashboard
nav: Suma otro dataset
icon: database
permalink: "/es/connect-datasets/how-to-use-two-on-one-dashboard/"
video: ohWr_sTvH3c
start: 4.3
end: 231.0
moments:
- at: 4
  label: Un dataset es lo mejor, dos puede pasar
- at: 28
  label: Los campos compartidos lo permiten
- at: 54
  label: 'Un pedido nuevo: familia de producto'
- at: 96
  label: Agrega un gráfico de otro dataset
- at: 164
  label: Dos datasets en un dashboard
- at: 193
  label: Por qué el gráfico nuevo no cambia
questions:
- q: "¿Qué es el faceting en un dashboard de CRM Analytics?"
  a: Un clic en un gráfico filtra los demás gráficos. Funciona solo por sí mismo entre consultas sobre el mismo dataset.
- q: Los usuarios piden un campo que tu dataset no tiene. ¿Qué opciones tienes?
  a: Agrégalo al dataset en la receta si tiene el mismo nivel de detalle. Si es más detallado, como los productos de una oportunidad, agrega un gráfico de un segundo dataset y conecta los dos.
---
Un dataset por dashboard es el diseño más simple, pero los pedidos cambian. Aquí a los usuarios les gusta el dashboard de oportunidades y piden ver también la **familia de producto**. El dataset de oportunidades no tiene ese campo, porque una oportunidad puede tener muchos productos.

Podrías rehacer los datos. Si ya existe un dataset sobre los productos de las oportunidades, es más rápido usarlo:

1. Edita el dashboard y arrastra un gráfico.
2. Si el asistente se abre en el dataset actual, vuelve atrás y elige el otro.
3. Ponle nombre a la consulta, agrega una medida y agrupa por familia de producto.
4. Colócalo en el lienzo.

Ahora pruébalo. Haz clic en una industria y todos los gráficos cambian menos el nuevo. No hay nada roto: CRM Analytics filtra los gráficos juntos solo cuando usan el mismo dataset.

Puedes conectarlos, pero solo si los dos datasets contienen los mismos campos. Así que planea con anticipación. Cuando crees el dataset de productos, trae también los campos de la cuenta y de la oportunidad.
