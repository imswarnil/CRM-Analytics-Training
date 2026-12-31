---
title: Une datos de un CSV con datos de Salesforce en una receta
nav: Suma datos de un CSV
description: Combina un CSV cargado con tu dataset de oportunidades en una receta nueva, conserva una fila por oportunidad y escribe el resultado en un dataset nuevo.
lang: es
section: datasets
number: 10
slug: how-to-join-csv-data-to-salesforce
icon: file-plus-2
permalink: "/es/datasets/how-to-join-csv-data-to-salesforce/"
video: "-0mp2mUjyVI"
start: 2335.9
end: 2576.8
moments:
- at: 2335
  label: Dos datasets, una meta
- at: 2368
  label: Receta nueva o reutiliza una
- at: 2413
  label: Selecciona ambos datasets
- at: 2501
  label: Deja Salesforce a la izquierda
- at: 2529
  label: Agrega la salida
questions:
- q: "¿Cómo combinas un archivo externo con datos de Salesforce?"
  a: Sube o conecta el archivo y únelo en una receta con los datos de Salesforce por una clave compartida, con estos a la izquierda. Un ID es una clave más segura que un nombre.
- q: Después de unir un CSV, algunas filas no tienen el monto externo. ¿Qué revisas?
  a: 'Busca claves que no coincidan exactamente: espacios de más, mayúsculas distintas, nombres cambiados o ID de 15 y 18 caracteres. Limpia la clave en la receta antes de unir.'
---
Tienes oportunidades de Salesforce y montos de facturas en un archivo CSV. Una receta corta los junta.

1. Crea una receta y selecciona ambos datasets como entrada.
2. Pon el dataset de oportunidades a la izquierda, para que cada oportunidad quede exactamente una vez.
3. Une los datos del CSV con un lookup por el campo que comparten ambos lados.
4. Aplica, agrega un nodo de salida y ponle un nombre claro al dataset nuevo.
5. Guarda y ejecuta.

El resultado tiene el monto de Salesforce y el monto externo en una fila, listos para comparar.

No siempre necesitas una receta nueva. Una existente podría tomar el CSV como una entrada más, y menos recetas significa menos que programar y reparar.

Dos hábitos ahorran problemas aquí. Nombra los datasets para que se puedan distinguir; varios con casi la misma etiqueta hacen fácil elegir el equivocado. Y revisa la clave: los nombres cambian y se repiten, así que pide al otro sistema el ID de Salesforce si puede guardarlo.
