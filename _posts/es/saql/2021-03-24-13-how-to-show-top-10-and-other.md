---
title: Top 10 más Other en SAQL con offset y union
description: Muestra las diez cuentas más grandes y junta al resto en una barra llamada Other. Usa limit para la primera parte, offset para el resto y union.
lang: es
section: saql
number: 13
slug: how-to-show-top-10-and-other
nav: Top 10 más Other
icon: trophy
permalink: "/es/saql/how-to-show-top-10-and-other/"
video: i0cy9wol9Oo
start: 668.7
end: 944.5
moments:
- at: 668
  label: 'La pregunta: los diez primeros y el resto'
- at: 743
  label: 'Primera parte: limit 10'
- at: 768
  label: Carga el dataset una sola vez
- at: 809
  label: 'Segunda parte: offset 10'
- at: 862
  label: Junta el resto en Other
- at: 911
  label: Une ambos y dibuja el gráfico
questions:
- q: "¿En qué orden van order, offset y limit?"
  a: Primero order, luego offset y luego limit. Offset sin un orden no tiene sentido, porque las filas saltadas podrían ser cualquiera.
- q: ¿Por qué un gráfico Top 10 sin "Other" a veces engaña?
  a: Los usuarios no ven cuánto falta. Diez cuentas pueden ser casi todo el negocio o solo una parte pequeña.
- q: "¿Qué hace group by all?"
  a: Pone todas las filas en un grupo, así que los agregados devuelven una sola fila con el total.
snippets:
- title: Las diez cuentas más grandes y Other
  lang: saql
  code: |
    data = load "opportunities";
    top10 = group data by 'Account.Name';
    top10 = foreach top10 generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    top10 = order top10 by 'sum_Amount' desc;
    top10 = limit top10 10;
    rest = group data by 'Account.Name';
    rest = foreach rest generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    rest = order rest by 'sum_Amount' desc;
    rest = offset rest 10;
    rest = group rest by all;
    rest = foreach rest generate "Other" as 'Account', sum('sum_Amount') as 'sum_Amount';
    final = union top10, rest;
links:
- title: 'Guía de SAQL: offset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-offset.html
---
Un gráfico de los diez primeros esconde el resto del negocio. Una barra más, "Other", muestra qué tan grande es ese resto.

1. Carga el dataset una vez y dale a ese flujo su propio nombre.
2. **Primera parte.** Agrupa por cuenta, suma el monto, ordena de mayor a menor y toma diez filas con `limit`.
3. **Segunda parte.** Haz la misma agrupación y orden, pero salta las primeras diez filas con `offset`.
4. Pon lo que queda en un solo grupo y llámalo "Other".
5. Une las dos partes con `union`.

Ambas partes deben usar el mismo orden. Si no, una cuenta puede aparecer en los diez primeros y en "Other", o en ninguno.

Los nombres de campo también deben ser iguales, o `union` no puede alinearlos.

Puedes probar el offset fácil: ponlo en 9 y la décima cuenta debe aparecer como la primera del resto. Vuelve a 10 y desaparece.
