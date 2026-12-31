---
title: Calcula la antigüedad de oportunidades en un dataflow
description: Calcula cuántos días lleva abierta una venta con daysBetween, agrega la fecha de la última ejecución, conecta el nodo nuevo y ejecuta sin errores.
lang: es
section: dataflows
number: 5
slug: how-to-calculate-opportunity-age
nav: Antigüedad en días
icon: calendar-clock
permalink: "/es/dataflows/how-to-calculate-opportunity-age/"
video: fiVVRLc58Yw
start: 894.1
end: 1112.4
moments:
- at: 894
  label: Crea un campo numérico de antigüedad
- at: 918
  label: Cómo lee las fechas daysBetween
- at: 976
  label: Precisión, escala y valor predeterminado
- at: 1010
  label: Agrega la fecha de la ejecución
- at: 1058
  label: Conecta el nodo nuevo y ejecuta
questions:
- q: "¿Cómo calculas la antigüedad de una oportunidad abierta en SAQL?"
  a: Usa daysBetween con la fecha de creación y now(). Convierte primero la fecha de creación, por ejemplo toDate(CreatedDate_sec_epoch).
- q: "¿Qué son la precisión y la escala de un campo numérico?"
  a: La precisión es la cantidad total de dígitos que el campo puede guardar. La escala es cuántos van después del punto decimal.
- q: Un dataflow falla en un campo de fecha nuevo. ¿Qué revisas primero?
  a: El formato de fecha. Debe coincidir con la forma en que está escrito el valor, incluida la hora si la tiene.
snippets:
- title: Días abierta, para ventas abiertas y cerradas
  lang: saql
  code: |
    case
      when 'StageName' == "Closed Won" || 'StageName' == "Closed Lost"
        then daysBetween(toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch))
      else daysBetween(toDate(CreatedDate_sec_epoch), now())
    end
links:
- title: 'Salesforce Ben: resumen de las transformaciones de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
En una venta cerrada, cuenta desde la fecha de creación hasta la de cierre. En una abierta, desde la fecha de creación hasta hoy.

Hay dos formas de dar una fecha a `daysBetween`. Puedes usar el campo que termina en `_sec_epoch`, que es la fecha como número. O puedes convertir el texto tú mismo, y entonces el formato debe coincidir exactamente. Una fecha de creación tiene hora. Una fecha de cierre no.

Pon el tipo en Numeric, con escala 0 porque quieres días enteros, y valor predeterminado 0.

El tercer campo guarda la hora de la ejecución. Ponlo en un dashboard para mostrar qué tan viejos son los datos. Un campo de fecha necesita un formato, y el editor no lo revisa.

Ahora conecta el nodo. Abre el nodo register y cambia su origen, o arrastra la flecha, pero con cuidado porque el botón de borrar está cerca. Actualiza el dataflow y ejecútalo después de cada cambio pequeño.
