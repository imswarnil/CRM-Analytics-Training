---
title: Carga códigos postales como dimensión para un mapa
nav: Códigos postales
description: Sube un CSV para un mapa propio y cambia el código postal de medida a dimensión. Sin ese cambio no puedes agrupar el mapa por código postal.
lang: es
section: custom-maps
number: 2
slug: how-to-load-zip-codes
icon: hash
permalink: "/es/custom-maps/how-to-load-zip-codes/"
video: vE_KkxSHG7I
start: 135.4
end: 262.4
moments:
- at: 135
  label: Los archivos que necesitas
- at: 152
  label: Crea un dataset desde un archivo CSV
- at: 207
  label: El código postal llega como medida
- at: 219
  label: Cámbialo a dimensión
- at: 244
  label: Sigue la carga en el monitor
questions:
- q: "¿Por qué un código postal debe ser una dimensión y no una medida?"
  a: Agrupas por código postal y nunca sumas códigos postales. Como texto, además, conserva un cero inicial que un número perdería.
- q: Después de subir un CSV, un campo por el que quieres agrupar no aparece en la lista. ¿Por qué?
  a: Probablemente se leyó como medida porque solo tiene dígitos. Cambia su tipo de campo a dimensión durante la carga y sube el archivo otra vez.
---
Un mapa necesita dos cosas: las formas y los datos. Esta parte prepara los datos.

1. En Analytics Studio elige **Create**, luego **Dataset** y luego **CSV File**.
2. Selecciona el archivo, aquí una lista de códigos postales de Los Ángeles con algunos números como salarios, y pasa al siguiente paso.
3. Ponle nombre al dataset.
4. En la vista previa de campos, haz clic en la columna del código postal. Se leyó como medida, porque solo contiene dígitos.
5. Cambia su **Field Type** a **Dimension**.
6. Sube el archivo y sigue el trabajo en el monitor de Data Manager.

El paso 5 es el que la gente olvida. Una medida es algo que se suma. La suma de dos códigos postales no significa nada, y una medida no puede ser el grupo que conecta las filas con las formas del mapa.

La misma regla vale para números de tienda, de cuenta y de teléfono. Si nunca calcularías con él, hazlo dimensión.
