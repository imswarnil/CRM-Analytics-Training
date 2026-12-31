---
title: 'Ejercicio Titanic: carga el CSV y revisa los datos'
nav: Carga los datos Titanic
description: Carga el CSV del Titanic en CRM Analytics, define bien los tipos de campo y comprueba que ambos resultados tengan suficientes filas antes de la historia.
lang: es
section: einstein-discovery
number: 15
slug: how-to-load-the-titanic-data
icon: ship
permalink: "/es/einstein-discovery/how-to-load-the-titanic-data/"
video: ihmdSFf7-6Y
start: 4.1
end: 340.7
moments:
- at: 4
  label: Consigue el archivo Titanic
- at: 43
  label: Crea un dataset desde el CSV
- at: 100
  label: El resultado como texto
- at: 145
  label: Números que solo son etiquetas
- at: 240
  label: Explora antes de la historia
- at: 268
  label: "¿Está equilibrado el resultado?"
questions:
- q: "¿Por qué una clase de pasajero 1, 2 o 3 debe ser una dimensión?"
  a: Es una etiqueta. Sumar clases o sacar su promedio no significa nada. Lo mismo vale para los códigos postales.
- q: "¿Qué es un dataset desequilibrado y por qué es un problema?"
  a: Un resultado es muy raro, por ejemplo 10 de 887 filas. El modelo tiene poco de qué aprender y puede parecer preciso prediciendo siempre el resultado común.
links:
- title: 'Stanford CS109: dataset del Titanic con 887 pasajeros'
  url: https://web.stanford.edu/class/archive/cs/cs109/cs109.1166/problem12.html
---
Este ejercicio usa una lista pública de pasajeros del Titanic. La pregunta: ¿quién tenía más probabilidad de sobrevivir?

1. En Analytics Studio, crea un dataset y elige el archivo CSV.
2. Mira **Survived**. En el archivo original es 0 o 1. Cámbialo primero en el CSV a No y Yes, para que se lea como texto con dos valores.
3. Haz de **Pclass** una dimensión. Los números 1, 2 y 3 son nombres de clases.
4. Deja la cantidad de familiares y la tarifa como medidas.
5. Sube el archivo.

El video también hace la edad una dimensión. Puedes dejarla como número, y entonces Einstein Discovery pone las edades en rangos.

Luego explora el dataset antes de crear nada. Agrupa por Survived: murieron 545 pasajeros y vivieron 342, así que ambos resultados tienen suficientes filas. Revisa también el género y la clase.

El error común es confiar en los tipos de campo que sugiere la carga. Ve dígitos y crea una medida, incluso con un código postal.
