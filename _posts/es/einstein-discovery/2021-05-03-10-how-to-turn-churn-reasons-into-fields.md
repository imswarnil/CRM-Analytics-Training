---
title: Convierte los motivos de churn en campos del dataset
nav: Motivos a campos
description: 'Con el ejemplo de una telefónica, pasa de grupos de clientes a motivos de churn y a campos como el tiempo desde el último teléfono: feature engineering.'
lang: es
section: einstein-discovery
number: 10
slug: how-to-turn-churn-reasons-into-fields
icon: smartphone
permalink: "/es/einstein-discovery/how-to-turn-churn-reasons-into-fields/"
video: 8j8znCSR_SU
start: 764.4
end: 1107.6
moments:
- at: 764
  label: Churn en una empresa telefónica
- at: 786
  label: Cuatro grupos de clientes
- at: 826
  label: Por qué importan los grupos
- at: 851
  label: Motivos en cada grupo
- at: 929
  label: Convierte motivos en métricas
- at: 1056
  label: La habilidad que marca la diferencia
questions:
- q: "¿Qué es el feature engineering? Da un ejemplo."
  a: Crear campos de entrada nuevos a partir de los datos que tienes. Por ejemplo, convertir la fecha del último cambio de teléfono en los meses desde ese cambio.
- q: El negocio habla de grupos de clientes que no están en tus datos. ¿Qué haces?
  a: Averigua si una regla puede crearlos, como la edad o el tipo de plan. Acuerda la regla con el negocio, agrega el campo en una receta y prueba si mejora el modelo.
---
Una empresa telefónica quiere saber por qué se van los suscriptores. No empieces por la tabla. Empieza por las personas y trabaja en tres pasos.

1. **Grupos.** El negocio piensa en adolescentes, clientes mayores, familias y usuarios de empresa.
2. **Motivos.** Cada grupo se va por sus propias razones. Los adolescentes quieren el teléfono más nuevo o tienen amigos en otra red. A los clientes mayores les puede costar cambiar de teléfono. Las familias buscan un buen paquete.
3. **Campos.** Convierte cada motivo en algo que puedas medir. "Quiere el teléfono más nuevo" se vuelve el tiempo desde que se reemplazó el último. "Amigos en otra red" se vuelve la cantidad de llamadas a otras redes.

El paso 3 es lo que se llama feature engineering. Normalmente esos campos todavía no están en tus datos.

No tendrás la lista completa bien a la primera, y está bien. Ejecuta una primera versión y agrega campos después. Lo que no funciona es cargar cada columna que tienes y esperar que el modelo encuentre un motivo que nadie registró.
