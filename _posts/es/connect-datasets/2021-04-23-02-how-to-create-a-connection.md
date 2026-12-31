---
title: 'Connect Data Sources: conecta datasets'
description: Vincula dos datasets por un campo que comparten, como la industria, para que un clic en un gráfico filtre también el otro. Se necesita una por campo.
lang: es
section: connect-datasets
number: 2
slug: how-to-create-a-connection
nav: Crea una conexión
icon: cable
permalink: "/es/connect-datasets/how-to-create-a-connection/"
video: ohWr_sTvH3c
start: 230.7
end: 364.9
moments:
- at: 230
  label: Abre Connect Data Sources
- at: 249
  label: Haz coincidir industria con industria
- at: 279
  label: Prueba la conexión
- at: 300
  label: Cada campo necesita su propia conexión
- at: 338
  label: Por qué importan los campos compartidos
questions:
- q: "¿Cómo haces que un clic filtre gráficos de otro dataset sin código?"
  a: En el modo de edición, abre Connect Data Sources y crea una conexión entre los campos equivalentes de los dos datasets. Así las selecciones en ese campo filtran ambos.
- q: Conectaste dos datasets por industria, pero un clic en el nombre de una oportunidad no hace nada. ¿Por qué?
  a: Una conexión cubre solo el campo que elegiste. Crea una segunda que relacione el nombre de la oportunidad en ambos datasets.
- q: Existe una conexión, pero el segundo gráfico queda vacío tras un clic. ¿Qué puede estar mal?
  a: Los valores no coinciden exactamente, por ejemplo ortografía o etiquetas distintas, o no hay datos que correspondan. Compara los valores del campo en ambos datasets.
---
**Connect Data Sources** le dice al dashboard que un campo de un dataset significa lo mismo que un campo de otro.

1. En el modo de edición, abre el menú del dashboard y elige **Connect Data Sources**.
2. Crea una conexión nueva y ponle el nombre del campo, por ejemplo Industry.
3. Elige el primer dataset y su campo de industria.
4. Elige el segundo dataset y su campo de industria. El orden no importa, y puedes agregar más datasets.
5. Guarda, cierra y prueba en el modo de vista.

Haz clic en Energy y ahora también cambia el gráfico de productos.

Después haz clic en el nombre de una oportunidad, y el gráfico de productos no se mueve. Cada campo necesita su propia conexión. Vuelve y crea una para el nombre de la oportunidad, y haz lo mismo para cada campo en el que hagan clic los usuarios.

Esto funciona porque el dataset de productos ya contiene los campos de la cuenta y de la oportunidad. Si falta un campo en un lado, no hay nada que conectar, y primero tienes que agregarlo en la receta.
