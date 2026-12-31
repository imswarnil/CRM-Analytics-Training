---
title: Crea una consulta y agrégala a un widget de gráfico
nav: Consulta y gráfico
description: 'Crea un gráfico por el camino largo una vez: la consulta, su nombre, su orden y luego llévala a un widget de gráfico. Así ves cómo se conectan.'
lang: es
section: dashboards
number: 5
slug: how-to-add-your-first-chart
icon: chart-bar
permalink: "/es/dashboards/how-to-add-your-first-chart/"
video: pBkGxhKw5p4
start: 832.3
end: 1006.5
moments:
- at: 832
  label: Por qué hacerlo lento una vez
- at: 858
  label: Crea y nombra la consulta
- at: 890
  label: Medida, grupo y orden
- at: 929
  label: Arrastra un widget de gráfico
- at: 942
  label: Suelta la consulta en el widget
- at: 981
  label: Cómo reacciona a otros widgets
questions:
- q: Dos gráficos deben mostrar los mismos números con formas distintas. ¿Creas dos consultas?
  a: No. Crea una consulta y úsala en los dos widgets. Hay menos que cargar y un solo lugar que cambiar.
- q: "¿Por qué conviene nombrar tú mismo cada consulta?"
  a: Un dashboard real tiene decenas. Un nombre claro te dice qué hace una consulta cuando la editas, la enlazas o escribes un binding.
snippets:
- title: Monto por oportunidad, de mayor a menor
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
---
Hay una forma más rápida de agregar un gráfico, pero hazlo en dos partes una vez. Después entenderás mejor cada dashboard.

**La consulta**

1. Haz clic en el lienzo y crea una consulta sobre tu dataset.
2. Ponle un nombre que diga lo que hace, como "Amount by opportunity".
3. Elige la suma del monto como medida y el nombre de la oportunidad como grupo.
4. Ordénala de mayor a menor y presiona Done.

**El widget**

1. Arrastra un widget de gráfico al lienzo. Está vacío.
2. Arrastra la consulta sobre el widget. Aparecen las barras.

Ahora selecciona el widget y mira los ajustes de su consulta. Deciden tres cosas: si le aplican los filtros globales, si intercambia selecciones con otros widgets y si un usuario puede seleccionar una barra o varias.

Cuando un gráfico no reaccione como esperas, revísalos primero.
