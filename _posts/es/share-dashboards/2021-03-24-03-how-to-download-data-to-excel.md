---
title: Descarga datos a Excel o CSV
description: Descarga un widget como imagen, Excel o CSV, obtén todas las columnas con una tabla de valores y sube su límite de 100 filas sin frenar el dashboard.
lang: es
section: share-dashboards
number: 3
slug: how-to-download-data-to-excel
nav: Descargar datos
icon: download
permalink: "/es/share-dashboards/how-to-download-data-to-excel/"
video: O3VOuWrCsIY
start: 330.3
end: 596.4
moments:
- at: 330
  label: Imagen, Excel o CSV de un widget
- at: 363
  label: Por qué un gráfico da solo dos columnas
- at: 400
  label: El límite de 100 filas y cómo subirlo
- at: 455
  label: Las descargas grandes, en su propio dashboard
- at: 507
  label: Superar las 10,000 filas
- at: 588
  label: El permiso que necesitas
questions:
- q: Un usuario exporta un gráfico y obtiene solo dos columnas. ¿Qué le dices?
  a: La exportación contiene lo que devuelve la consulta, así que un gráfico agrupado por nombre con un monto da dos columnas. Usa una tabla de valores para obtener filas con todos los campos.
- q: Los usuarios no ven la opción de descargar datos. ¿Qué revisas?
  a: Que su conjunto de permisos incluya Download CRM Analytics Data. Luego que las acciones del widget no estén ocultas en ese widget.
- q: "¿Por qué no subir el límite de filas en la tabla de tu dashboard principal?"
  a: La consulta más grande corre para todos los que abren el dashboard. Pon la tabla de exportación en su propio dashboard, para que solo la espere quien necesita el archivo.
snippets:
- title: Consulta por fila con un límite más alto
  lang: saql
  code: |
    q = load "Opportunities";
    q = foreach q generate 'Name' as 'Name', 'StageName' as 'StageName', 'Amount' as 'Amount';
    q = order q by 'Amount' desc;
    q = limit q 10000;
---
Abre el menú de un widget y elige **Share** para descargar solo ese widget, como imagen, archivo de Excel o CSV.

El archivo contiene lo que devuelve la consulta del widget. Un gráfico agrupado por nombre de oportunidad da un nombre y un monto, nada más. Para el detalle completo, descarga desde una **tabla de valores**, que muestra filas sin agrupar.

Una tabla de valores devuelve 100 filas de forma predeterminada, porque nadie se desplaza más en un dashboard. Puedes subir el límite de consulta a 10,000 en el editor. En la propia consulta se puede poner un límite mayor, pero entonces tu navegador tiene que construir el archivo. Con una tabla ancha puede tardar muchos minutos y fallar. Pruébalo o divide la exportación por división o año.

No pongas una tabla grande de exportación en el dashboard que todos usan, porque frena cada visita. Crea un dashboard aparte llamado algo como Download Data.

Los usuarios también necesitan el permiso para descargar datos, que se da en un conjunto de permisos.
