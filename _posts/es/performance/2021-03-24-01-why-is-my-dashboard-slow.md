---
title: "¿Por qué mi dashboard está lento?"
description: Demasiadas consultas, bindings y filtros de lista hacen lento un dashboard. Aprende qué corre al abrirlo y cinco cambios para que cargue más rápido.
lang: es
section: performance
number: 1
slug: why-is-my-dashboard-slow
nav: Por qué está lento
icon: gauge
permalink: "/es/performance/why-is-my-dashboard-slow/"
video: 7GnANeEAS60
start: 29.5
end: 168.2
moments:
- at: 29
  label: Qué corre cuando se abre un dashboard
- at: 67
  label: Red, computadora y navegador
- at: 104
  label: Usa menos consultas
- at: 122
  label: Divide el dashboard en páginas
- at: 136
  label: Filtros de lista con valor inicial
- at: 155
  label: Filtros globales antes que bindings
questions:
- q: Un dashboard tarda 20 segundos en abrir. ¿Qué cambias primero?
  a: 'Busca las consultas más lentas y reduce cuántas corren a la vez: une las que solo difieren en la medida, mueve gráficos a otras páginas y cambia bindings por faceting o conexiones de datos.'
- q: "¿Por qué las páginas hacen más rápido un dashboard?"
  a: Solo tienen que correr las consultas de la página en pantalla. Las demás esperan hasta que el usuario abre su página.
- q: "¿Por qué los bindings pueden hacer lento un dashboard?"
  a: Un binding necesita primero el resultado de otra consulta, así que las consultas se esperan entre sí y no corren en paralelo.
snippets:
- title: Una consulta para tres widgets de número
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate sum('Amount') as 'Total_Amount', avg('Amount') as 'Avg_Amount', count() as 'Deals';
links:
- title: 'Trailhead: técnicas avanzadas de dashboards'
  url: https://trailhead.salesforce.com/content/learn/modules/advanced-dashboard-techniques
---
Cuando se abre un dashboard pasan muchas cosas a la vez. Cada gráfico, número y lista tiene una consulta. Los bindings esperan el resultado de otras consultas. Los pasos Apex llaman código y esperan la respuesta. Una red lenta o una computadora vieja suman.

Estos cambios suelen ayudar más:

1. **Comparte consultas.** Si muestras el monto total, el monto promedio y la cantidad de oportunidades, usa una consulta con tres medidas y haz que tres widgets lean de ella.
2. **Usa páginas.** Solo la página en pantalla necesita sus consultas.
3. **Limita los filtros de lista.** Cada lista necesita su propia consulta. Una lista con valor inicial hace que las demás esperen ese valor.
4. **Prefiere filtros globales.** Recortan los datos antes de que empiece otro trabajo.
5. **Evita los bindings cuando puedas.** El faceting funciona dentro de un dataset, y las conexiones de datos funcionan entre dos.

No juzgues la velocidad solo en tu propia laptop. Pide a alguien que usa el dashboard que lo abra en su computadora y en su red.
