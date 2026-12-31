---
title: Explora un dataset en una lente
nav: Explora un dataset
description: Abre un dataset, cambia la medida, agrupa y divide las barras, muestra solo los tres primeros y filtra las filas, sin escribir código.
lang: es
section: explore-data
number: 2
slug: how-to-explore-a-dataset
icon: chart-bar
permalink: "/es/explore-data/how-to-explore-a-dataset/"
video: G3NLtd5A1VM
start: 175.0
end: 335.3
moments:
- at: 175
  label: Abre el dataset
- at: 200
  label: Cambia la medida
- at: 230
  label: Agrupa y divide el gráfico
- at: 257
  label: Deshaz tus pasos
- at: 269
  label: Muestra los tres primeros
- at: 319
  label: Agrega un filtro
questions:
- q: "¿Cómo muestras en una lente las 10 cuentas con mayor monto?"
  a: Pon como medida la suma del monto, agrupa por nombre de cuenta, ordena de mayor a menor y define el límite de consulta en 10.
- q: "¿Cuál es la diferencia entre un filtro y un límite de consulta?"
  a: Un filtro quita filas antes de calcular los números. Un límite solo corta cuántas filas de resultado se muestran, así que su efecto depende del orden.
snippets:
- title: Tres primeras cuentas por monto
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'Total';
    q = order q by 'Total' desc;
    q = limit q 3;
---
Selecciona un dataset en Analytics Studio y se abre como lente, con una barra que cuenta todas las filas. Si falta uno nuevo, recarga la página.

Desde aquí das forma a la pregunta:

- **Medida**: selecciona su nombre para cambiar el conteo de filas por, por ejemplo, la suma del monto. Puedes agregar una segunda.
- **Grupo**: elige un campo para las barras, como el tipo de cuenta.
- **Trellis**: divide el gráfico en gráficos pequeños, uno por cada tipo de oportunidad.
- **Filtro**: conserva solo algunas filas, por dimensión, fecha o medida.
- **Límite de consulta**: muestra solo los primeros resultados.

Deshacer te lleva un paso atrás cada vez, así que prueba con libertad.

El límite causa la mayoría de los errores. Corta la lista después de ordenar. Ordena el monto de mayor a menor y un límite de tres da los tres mejores. Ordena al revés y obtienes los tres peores. Sin ningún orden, los tres que ves no significan nada.
