---
title: 'Formato condicional: rojo, amarillo y verde'
nav: Rojo, amarillo, verde
description: 'Configura el formato condicional de un gauge: elige la medida, divídela en tres rangos, escoge los colores y llámalos low, medium y high.'
lang: es
section: dashboards
number: 10
slug: how-to-color-by-threshold
icon: traffic-cone
permalink: "/es/dashboards/how-to-color-by-threshold/"
video: 947dd51bXE4
start: 1.1
end: 100.2
moments:
- at: 1
  label: Por qué dar color a un número
- at: 15
  label: Elige los dos límites
- at: 40
  label: 'Primer rango: menos de 26 millones'
- at: 54
  label: Segundo rango en amarillo
- at: 78
  label: Tercer rango en verde
questions:
- q: "¿Qué necesitas saber antes de poner límites de color?"
  a: Qué considera el negocio bueno y malo, y quién lo decide. Colores sin límites acordados causan discusiones y no ayudan a nadie a actuar.
- q: "¿Bastan el rojo, el amarillo y el verde para mostrar un estado?"
  a: No para todos, porque algunas personas no distinguen el rojo del verde. Da también a cada rango una etiqueta como low, medium y high.
---
Un gauge dice 40 millones. ¿Es bueno? El formato condicional responde con un color.

1. Selecciona el widget y abre **Conditional Formatting** en sus propiedades.
2. Elige la medida, aquí la suma del monto, y trabaja con rangos (bins). Un bin es un rango de valores con su propio color.
3. Define el primer rango como todo lo que está por debajo de 26 millones, píntalo de rojo y ponle la etiqueta "Low".
4. Agrega un segundo rango hasta 65 millones, en amarillo, con la etiqueta "Medium".
5. El último rango toma todo lo de arriba. Ponlo en verde y llámalo "High".
6. Guarda.

Las etiquetas valen el minuto extra. Ayudan a quienes no ven la diferencia entre rojo y verde, y explican el color a un usuario nuevo.

Los límites del video son para practicar. En un proyecto real, pídeselos al responsable de la métrica.

Recuerda además que los límites no siguen un filtro. Si 65 millones es bueno para toda la empresa, una región estará en rojo todo el año.
