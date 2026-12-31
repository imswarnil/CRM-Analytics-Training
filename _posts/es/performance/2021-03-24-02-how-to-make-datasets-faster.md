---
title: Haz que los datasets se consulten más rápido
description: Haz el trabajo pesado al cargar los datos, no al abrir el dashboard. Crea campos marca, quita decimales innecesarios y prueba con datos realistas.
lang: es
section: performance
number: 2
slug: how-to-make-datasets-faster
nav: Datasets más rápidos
icon: database-zap
permalink: "/es/performance/how-to-make-datasets-faster/"
video: 7GnANeEAS60
start: 169.6
end: 270.8
moments:
- at: 169
  label: El orden de los grupos en SAQL
- at: 182
  label: Menos decimales
- at: 196
  label: Por qué una muestra de sandbox engaña
- at: 244
  label: Crea marcas al cargar los datos
- at: 262
  label: Campos compartidos para datos conectados
questions:
- q: "¿Qué es la cardinalidad y por qué importa para la velocidad?"
  a: Es la cantidad de valores distintos de un campo. Agrupar por un campo con un millón de valores, como un ID de registro, cuesta mucho más que agrupar por uno con diez.
- q: El dashboard es rápido en el sandbox pero lento en producción. ¿Por qué?
  a: El sandbox suele tener menos filas y valores menos variados. Prueba con un volumen de datos y una mezcla de valores parecidos a los de producción.
snippets:
- title: Una marca por la cual filtrar
  lang: saql
  code: |
    case
      when 'Amount' >= 100000 && 'DaysOpen' > 90 then "Yes"
      else "No"
    end
links:
- title: 'Trailhead: estudia la capa de datos'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
El trabajo hecho una vez, al cargar los datos, no se repite para cada usuario.

**Crea marcas pronto.** Si un gráfico revisa cuatro condiciones para hallar oportunidades en riesgo, haz esa revisión en la receta o el dataflow y guarda la respuesta como "Yes" o "No". Así el dashboard filtra por un solo campo y todos los gráficos usan la misma regla.

**Quita decimales.** Una antigüedad en días no necesita ninguno.

**Cuida el orden de los grupos.** En SAQL pesado, agrupa primero por el campo con más valores distintos y luego ordena el resultado como lo quieras.

**Agrega campos compartidos.** Región, propietario o cuenta en cada dataset permiten conectarlos sin un binding.

El error que debes evitar es probar con una muestra fácil. Si copias un millón de filas y todas son de un solo estado, un gráfico por estado parece muy rápido. Producción tiene todos los estados y muchos otros valores. Copia una muestra con la misma mezcla que los datos reales.
