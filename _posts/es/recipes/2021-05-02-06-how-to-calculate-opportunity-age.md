---
title: Calcula la antigüedad de una oportunidad en una receta
nav: Antigüedad
description: Cuenta los días entre dos fechas con el botón Date Difference o datediff, y usa case para medir hasta hoy las oportunidades abiertas.
lang: es
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/es/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1120
end: 1428
moments:
- at: 1120
  label: Cuánto tiempo estuvo abierta la venta
- at: 1146
  label: Usa Date Difference sin código
- at: 1197
  label: Corrige un resultado negativo
- at: 1246
  label: Escribe lo mismo como fórmula
- at: 1287
  label: Un case para ventas aún abiertas
- at: 1364
  label: Tipo de salida y valor predeterminado
questions:
- q: "¿En qué orden das las fechas a datediff en una receta?"
  a: Primero la fecha final y luego la inicial. Si las inviertes, obtienes números negativos.
- q: "¿Por qué no basta revisar si la fecha de cierre está vacía para hallar oportunidades abiertas?"
  a: Salesforce exige una fecha de cierre en cada oportunidad, así que las abiertas tienen una fecha prevista. Usa IsClosed para saber si la venta terminó.
snippets:
- title: Antigüedad en días, las abiertas cuentan hasta hoy
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
links:
- title: 'Salesforce Blogger: las fechas en las recetas sin misterio'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
La antigüedad es la cantidad de días desde la fecha de creación hasta la de cierre.

**Sin código.** Selecciona la fecha de creación, abre el menú de fórmulas y elige **Date Difference**. Escoge la fecha de cierre como final. Si el resultado es negativo, empezaste por la fecha equivocada.

**Con una fórmula.** `datediff` recibe primero la fecha final y después la inicial. Necesitas esta versión cuando la regla tiene condiciones.

Una venta abierta necesita una: contar hasta hoy y usar la fecha de cierre solo en las terminadas. Una sentencia `case` lo hace. El video comprueba si la fecha de cierre está vacía. En las oportunidades estándar nunca lo está, porque Salesforce la llena con la fecha prevista. Comprueba la marca de cerrada, como en el ejemplo de código.

Define la salida como un número sin decimales. Deja vacío el valor predeterminado si quieres que las fechas faltantes se sigan viendo. Un cero parece una venta que se cerró el primer día.

Haz esto en la receta y todos los dashboards mostrarán la misma antigüedad.
