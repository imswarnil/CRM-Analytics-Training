---
title: Muestra imágenes en un widget de tabla
nav: Tabla con fotos
description: Agrega una tabla de valores, incluye un campo con la URL de una imagen y muéstralo como foto. Sirve para fotos de propietarios o productos.
lang: es
section: dashboards
number: 12
slug: how-to-show-images-in-a-table
icon: image
permalink: "/es/dashboards/how-to-show-images-in-a-table/"
video: 947dd51bXE4
start: 374.3
end: 564.1
moments:
- at: 374
  label: Agrega una tabla de valores
- at: 413
  label: Las columnas predeterminadas y una más
- at: 454
  label: Ajusta la tabla al widget
- at: 479
  label: Muestra el dato como imagen
- at: 518
  label: Renombra la columna de la foto
- at: 531
  label: Edita campos del dataset en la lente
questions:
- q: "¿Cómo muestras fotos de productos en una tabla de dashboard?"
  a: Trae al dataset un campo con la URL de la imagen, agrégalo a una tabla de valores y configura esa columna para mostrar su dato como imagen.
- q: Quieres cambiar la etiqueta de un campo en todo el dataset, pero el dashboard solo deja copiar el nombre de API. ¿Por qué?
  a: El editor de consultas de un dashboard no edita campos del dataset. Abre el dataset en una lente y usa ahí el panel Fields, con permiso para editar el dataset.
---
Una tabla de valores lista registros sueltos, para que la gente pueda ver qué hay detrás de un gráfico.

1. Crea una consulta llamada "Details" y cámbiala a tabla de valores. Empieza con las columnas predeterminadas del dataset.
2. Agrega el campo con la foto del propietario. Contiene una dirección web, no una imagen.
3. Presiona Done, arrastra un widget de tabla al lienzo y suelta la consulta encima.
4. En las propiedades, ajusta el espaciado para que los datos quepan en el widget y elige el tema oscuro.
5. Abre los ajustes de columna, selecciona el campo de la foto y elige mostrar su dato como imagen.
6. Renombra la columna de algo como `OwnerId.SmallPhotoUrl` a "Photo".

Esto también sirve para fotos de productos.

El editor de consultas se parece a una lente, pero no lo es. En una lente, el panel Fields permite cambiar etiquetas y formatos del dataset. En el dashboard, el mismo lugar solo permite copiar el nombre de API.
