---
title: Limpia datasets sin uso y nodos de dataflow
nav: Limpia los trabajos
description: Los datasets viejos siguen corriendo en tus dataflows y cuestan tiempo y filas. Busca los que nadie consulta, respalda el archivo y quita sus nodos.
lang: es
section: best-practices
number: 3
slug: how-to-clean-up-unused-datasets
icon: trash-2
permalink: "/es/best-practices/how-to-clean-up-unused-datasets/"
video: U0hTmWpG_1g
start: 227.9
end: 333.4
moments:
- at: 227
  label: Usa más de un trabajo de datos
- at: 254
  label: Los nodos viejos siguen corriendo
- at: 266
  label: Encuentra datasets que nadie usa
- at: 292
  label: Un propósito claro por dataset
- at: 321
  label: Conoce los límites
questions:
- q: Tu dataflow nocturno tarda tres horas. ¿Dónde miras primero?
  a: En los detalles del trabajo en el monitor, para ver qué nodos tardan más. Luego quita los nodos de datasets sin uso, elimina campos innecesarios y divide el resto en trabajos separados.
- q: Eliminas un dataset y al día siguiente vuelve. ¿Por qué?
  a: La receta o el dataflow todavía lo escribe. Primero quita del trabajo el nodo de salida o de registro y después elimina el dataset.
---
En los primeros meses de un proyecto creas muchos datasets para probar cosas. Después usas cinco, y los otros quince siguen ejecutándose cada noche. Toman tiempo, y sus filas cuentan para tu límite.

Una limpieza se ve así:

1. En Data Manager, abre la lista de datasets y mira cuándo se consultó cada uno por última vez.
2. Anota los que nadie ha usado en mucho tiempo.
3. Pregunta a los dueños. Un informe de fin de año puede parecer sin uso en junio.
4. Descarga el dataflow como respaldo.
5. Busca los nodos que crean esos datasets y quítalos.
6. Ejecuta el trabajo y compara el tiempo.

Quita el nodo, no solo el dataset. Si el nodo se queda, la siguiente ejecución vuelve a crear el dataset.

Usa varios trabajos más pequeños, para que cada uno tenga su propio horario. Decide de qué trata cada dataset. Pon las claves comunes, como el Id de la cuenta, en todos, para que un dashboard pueda conectarlos.
