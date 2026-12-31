---
title: Lista cuentas sin oportunidades en SAQL
description: Filtra la lista relacionada por is null, quita la columna auxiliar y revisa el resultado. Hoy un anti join da la misma lista en menos líneas.
lang: es
section: saql
number: 11
slug: how-to-list-accounts-without-opportunities
nav: Solo los huecos
icon: filter-x
permalink: "/es/saql/how-to-list-accounts-without-opportunities/"
video: i0cy9wol9Oo
start: 304.8
end: 528.9
moments:
- at: 304
  label: Filtra por is null
- at: 335
  label: O filtra por un conteo de cero
- at: 364
  label: Quita la columna auxiliar
- at: 414
  label: Ponlo en el dashboard
- at: 444
  label: Compara con la otra lista
questions:
- q: "¿Qué hace un anti join en SAQL?"
  a: Devuelve las filas del primer flujo que no tienen coincidencia en el segundo. Un semi join es lo contrario y devuelve solo las que sí la tienen.
- q: "¿Por qué el filtro sobre el nombre vacío no puede ir antes de foreach?"
  a: El null aparece solo después de relacionar y proyectar los dos flujos. Antes no existe esa columna para filtrar.
- q: "¿Cómo compruebas un valor vacío en SAQL?"
  a: Con is null e is not null. Una comparación con == no funciona, porque null no se puede comparar.
snippets:
- title: La forma del video
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = filter q by 'Opp_Account' is null;
    q = foreach q generate 'Name' as 'Name', 'count' as 'count';
- title: 'Hoy más corto: un anti join'
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = join acc by ('Id') anti, opp by ('AccountId');
    q = foreach q generate 'Id' as 'Id', 'Name' as 'Name';
    q = limit q 2000;
links:
- title: 'Guía de SAQL: semi y anti join'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-join-semi-anti.html
---
La lista relacionada tiene un null por cada cuenta sin oportunidades. Dos líneas terminan el trabajo.

1. **Filtra** las filas terminadas con `is null`. Solo quedan las cuentas sin coincidencia.
2. **Proyecta otra vez** sin la columna auxiliar. Se necesitaba para la prueba, pero ahora está vacía en todas las filas.

También podrías contar las oportunidades y conservar las filas donde ese conteo sea cero. Elige la versión que te resulte más fácil de leer.

Luego comprueba la respuesta. Pon al lado un segundo gráfico con las cuentas que sí tienen oportunidades. Ningún nombre debe estar en ambos. Toma un minuto y detecta un nombre de campo equivocado, que de otro modo pondría todas las cuentas en la lista.

SAQL ahora tiene una forma más corta que no está en el video: `join` con `anti`. Devuelve las filas del primer flujo que no tienen pareja en el segundo. Úsalo sobre el ID del registro, ya que dos cuentas pueden compartir un nombre.
