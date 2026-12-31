---
title: Lista de revisión antes de publicar un dashboard
nav: Antes de publicar
description: 'Revisa antes de compartir un dashboard: un solo propósito, filtros globales, páginas, sin consultas sin uso, versiones guardadas y diseño para teléfono.'
lang: es
section: best-practices
number: 4
slug: what-to-check-before-you-go-live
icon: clipboard-check
permalink: "/es/best-practices/what-to-check-before-you-go-live/"
video: U0hTmWpG_1g
start: 333.7
end: 436.2
moments:
- at: 333
  label: "¿De qué trata este dashboard?"
- at: 348
  label: Filtros y páginas para la velocidad
- at: 364
  label: Guarda seguido y nombra las versiones
- at: 379
  label: Elimina las consultas sin uso
- at: 394
  label: Haz el diseño para teléfono al final
questions:
- q: "¿Por qué conviene eliminar las consultas que ningún widget usa?"
  a: Se quedan en el dashboard después de eliminar un widget y aun así pueden ejecutarse. Cuestan tiempo y confunden a quien lo edite después.
- q: "¿Por qué hacer al final el diseño móvil?"
  a: Es una disposición aparte de los mismos widgets. Cada cambio posterior en el diseño de computadora quizá haya que repetirlo ahí.
---
Repasa esta lista antes de compartir un dashboard.

- **Un solo tema.** Di en una frase qué responde. Si necesitas dos frases, haz dos dashboards y enlázalos.
- **Filtros globales.** Un filtro que aplica a todo, como este año, reduce las filas de todas las consultas a la vez.
- **Páginas.** Saca los detalles de la primera página para que corran menos consultas al inicio.
- **Tablas comparativas.** Prueba una antes de escribir SAQL. Resuelve muchos cálculos con clics.
- **Consultas sin uso.** En el modo de edición, abre la lista de consultas y revisa las que no se usan. Borrar un gráfico no siempre borra su consulta.
- **Guarda seguido.** El editor corre en un navegador, y si cierras la pestaña pierdes tu trabajo. Escribe una nota breve en cada versión.
- **El teléfono al final.** Termina primero el de computadora, luego acomoda el de teléfono y pruébalo en un teléfono real.
