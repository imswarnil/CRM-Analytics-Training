---
title: 'Sentencia case en una receta: diferencia de fechas con fechas vacías'
nav: Fórmula con case
description: Escribe datediff como fórmula personalizada, agrega un case para contar hasta hoy sin fecha de cierre y define el tipo de salida y el valor predeterminado.
lang: es
section: recipes
number: 7
slug: how-to-write-a-case-statement-in-a-recipe
icon: split
permalink: "/es/recipes/how-to-write-a-case-statement-in-a-recipe/"
video: RwAjt3m4uBU
start: 1241.6
end: 1427.8
moments:
- at: 1241
  label: Escribe datediff como fórmula
- at: 1274
  label: Un case para fecha de cierre vacía
- at: 1341
  label: La rama else
- at: 1371
  label: Tipo de salida y valor predeterminado
questions:
- q: "¿En qué orden das las fechas a datediff en una receta?"
  a: Primero la fecha final y luego la inicial. Si las inviertes, obtienes números negativos.
- q: "¿Por qué no basta con buscar una fecha de cierre vacía para encontrar oportunidades abiertas?"
  a: Salesforce exige una fecha de cierre en cada oportunidad, así que las abiertas tienen una fecha prevista. Usa IsClosed para saber si la venta terminó.
snippets:
- title: Antigüedad en días, las ventas abiertas cuentan hasta ahora
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
---
Una fórmula personalizada te permite agregar condiciones que la opción Date Difference no tiene.

`datediff` recibe primero la fecha final y después la inicial. `now()` es hoy. Una sentencia `case` elige qué fecha final usar:

1. Abre **Custom Formula** en una transformación.
2. Escribe `case when` la fecha de cierre es null, entonces los días desde la fecha de creación hasta `now()`.
3. En `else`, toma los días desde la fecha de creación hasta la fecha de cierre.
4. Define el tipo de salida como número. No necesitas decimales.
5. Ponle nombre al campo y haz clic en Apply.

**Valor predeterminado.** Déjalo vacío si quieres que los valores faltantes se sigan viendo. Un cero parece una venta que se cerró el primer día.

**Qué puede salir mal.** En las oportunidades estándar la fecha de cierre nunca está vacía, porque contiene la fecha prevista. Comprueba la marca de cerrada, como en el ejemplo de código.
