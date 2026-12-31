---
title: 'Empieza con un CSV: dos fases de un proyecto'
nav: Empieza pequeño
description: Carga primero un CSV rápido, encuentra los 25 a 30 campos que importan y solo después crea el flujo de datos real. No esperes datos perfectos.
lang: es
section: einstein-discovery
number: 11
slug: why-start-with-a-csv
icon: footprints
permalink: "/es/einstein-discovery/why-start-with-a-csv/"
video: 8j8znCSR_SU
start: 1108.6
end: 1438.1
moments:
- at: 1108
  label: 'Fase 1: un CSV rápido'
- at: 1143
  label: No empieces por las tuberías de datos
- at: 1233
  label: Suficientemente bueno, y en uso
- at: 1259
  label: "¿Y los datos desordenados?"
- at: 1314
  label: Actualización, duraciones y marcas
- at: 1406
  label: "¿Cómo lo usará la gente?"
questions:
- q: "¿Por qué empezar un proyecto de Einstein Discovery con un archivo CSV?"
  a: En horas aprendes qué campos importan. Si primero construyes todo el flujo de datos, pasas semanas en campos que el modelo quizá nunca use.
- q: "¿Cada cuánto debes actualizar un modelo implementado?"
  a: No cada día. Actualízalo cuando baje la precisión, cuando cambie el negocio o según un plan, como cada pocos meses. Las puntuaciones igual pueden actualizarse a diario.
- q: "¿Por qué una duración suele ser mejor entrada que una fecha?"
  a: Una fecha como el 3 de mayo de 2019 no volverá. "24 meses con el mismo teléfono" se puede comparar entre clientes y tendrá sentido el año que viene.
---
Muchos proyectos se atascan antes del primer modelo, porque el equipo intenta conectar primero todos los sistemas. Trabaja en dos fases.

**Fase 1.** Exporta algunos archivos CSV y cárgalos. Ejecuta una historia, lee los avisos, cambia algo y ejecútala otra vez. Puedes empezar con 200 campos, pero al final un modelo normalmente usa de 25 a 30.

**Fase 2.** Ahora sabes qué campos importan. Construye el flujo de datos real solo para ellos, con uniones, duraciones como "meses desde el último pedido" y marcas basadas en una condición.

Los datos no tienen que ser perfectos. Si los errores están repartidos parejo en todos los grupos, dañan menos. Si una región tiene datos mucho peores que las otras, corrígelo primero, porque el modelo aprenderá los errores como si fueran hechos.

Un modelo que ayuda hoy a los usuarios suele valer más que otro mes de trabajo por un 2% más de precisión.

Decide también pronto dónde verá la gente el resultado: en una página de registro, en un dashboard con los diez mejores o en otro sistema.
