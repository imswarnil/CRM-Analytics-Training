---
title: Cambia AND por OR en un filtro SAQL
description: Los filtros del diseñador deben cumplirse todos. Pasa a SAQL, pon dos condiciones entre paréntesis, escribe or entre ellas y vuelve al gráfico.
lang: es
section: saql
number: 4
slug: how-to-filter-with-or
nav: Filtra con OR
icon: split
permalink: "/es/saql/how-to-filter-with-or/"
video: jBpda8PQX58
start: 671.1
end: 775.3
moments:
- at: 671
  label: Los filtros se unen con and
- at: 694
  label: Abre el modo SAQL
- at: 733
  label: Agrega paréntesis y or
- at: 761
  label: Vuelve al gráfico
questions:
- q: "¿Cuál es el símbolo SAQL para or?"
  a: Dos barras verticales. También puedes escribir la palabra or. Para and, usa dos signos & o la palabra and.
- q: "¿Por qué pones paréntesis alrededor de los dos lados de un or?"
  a: Sin ellos, una condición unida con and puede pertenecer a un solo lado. Los paréntesis aseguran que el filtro de fecha, por ejemplo, se aplique a ambos.
snippets:
- title: Clientes o negocio nuevo, este año
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current year"];
    q = filter q by ('Account.Type' == "Customer" || 'Type' == "New Business");
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
En el diseñador, todos los filtros de una consulta se combinan con "and". Un usuario puede pedir otra cosa: cuentas que son clientes, **o** ventas que son negocio nuevo.

Este es uno de los cambios SAQL útiles más pequeños:

1. Crea el gráfico con todos sus filtros haciendo clic.
2. Pasa al modo SAQL.
3. Busca la línea de filtro. Pon las dos condiciones entre paréntesis.
4. Cambia la palabra entre ellas por `or`, o usa `||`.
5. Ejecuta la consulta y vuelve al gráfico.

Si la consulta tiene dos columnas con sus propios filtros, cambia ambas. Si olvidas una, las columnas cuentan cosas distintas y nadie lo nota.

Deja el filtro de fecha fuera de los paréntesis. Debe cumplirse siempre.

Si las dos condiciones son sobre el mismo campo, no necesitas nada de esto. Un filtro normal con varios valores ya significa "uno de estos".
