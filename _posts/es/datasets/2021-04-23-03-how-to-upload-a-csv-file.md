---
title: Sube un archivo CSV
nav: Sube un CSV
description: Convierte un archivo CSV en dataset en pocos clics, corrige un número que debería ser texto y aprende cómo automatizar las cargas repetidas.
lang: es
section: datasets
number: 3
slug: how-to-upload-a-csv-file
icon: file-up
permalink: "/es/datasets/how-to-upload-a-csv-file/"
video: "-0mp2mUjyVI"
start: 398.4
end: 702.2
moments:
- at: 398
  label: El archivo de ejemplo
- at: 454
  label: Empieza la carga
- at: 496
  label: El archivo de esquema
- at: 523
  label: Cambia una medida a dimensión
- at: 625
  label: Automatiza las cargas repetidas
questions:
- q: Subes un CSV y el código postal queda como medida. ¿Qué haces?
  a: Cambia el campo a dimensión en la vista previa antes de terminar la carga. Como número puede perder los ceros iniciales, y sumar códigos postales no significa nada.
- q: "¿Para qué sirve el archivo de metadatos en una carga de CSV?"
  a: 'Es un archivo JSON que describe cada columna: nombre, tipo, formato de fecha y opciones como varios valores en un campo. Edítalo cuando la pantalla de carga no ofrezca el ajuste que necesitas.'
- q: "¿Cómo automatizarías una carga diaria de CSV?"
  a: Usa una herramienta ETL o un script que llame a la External Data API. Dataset Utils, una herramienta de código abierto en GitHub, también puede cargar archivos, pero no tiene soporte oficial.
snippets:
- title: Marca una columna como multivalor en el archivo de metadatos
  lang: json
  code: |
    {
      "fullyQualifiedName": "Partners.Regions",
      "name": "Regions",
      "label": "Regions",
      "type": "Text",
      "isMultiValue": true,
      "multiValueSeparator": ";"
    }
links:
- title: 'GitHub: Analytics Cloud Dataset Utils'
  url: https://github.com/forcedotcom/Analytics-Cloud-Dataset-Utils
---
Cargar un CSV es la forma más rápida de traer datos externos, por ejemplo montos de facturas exportados de un sistema de finanzas.

1. En Analytics Studio, elige **Create**, luego **Dataset** y luego **CSV File**.
2. Escoge el archivo, ponle nombre al dataset y elige la app que lo contendrá.
3. Revisa la vista previa. Cada columna es una dimensión, una medida o una fecha.
4. Corrige cualquier suposición equivocada y sube el archivo.

El paso 3 es el que la gente hace de prisa. Un código postal parece un número, así que puede llegar como medida. Quieres agrupar por él, no sumarlo, así que cámbialo a dimensión.

Algunos ajustes no están en la pantalla, como una columna que guarda varios valores. Para esos, descarga el archivo de esquema, edítalo y súbelo otra vez con los datos.

Una carga ocurre una vez. No hay ninguna receta ni dataflow detrás, así que nada la actualiza. Si el archivo llega cada día, automatiza la carga. Dataset Utils puede hacerlo, pero no tiene soporte oficial.
