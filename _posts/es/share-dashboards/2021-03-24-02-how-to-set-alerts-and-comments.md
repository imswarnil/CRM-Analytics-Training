---
title: Alertas y comentarios en widgets
description: Configura una notificación que te escriba por correo cuando un número pase un límite y anota un widget para comentarlo con colegas en Chatter.
lang: es
section: share-dashboards
number: 2
slug: how-to-set-alerts-and-comments
nav: Alertas y comentarios
icon: bell
permalink: "/es/share-dashboards/how-to-set-alerts-and-comments/"
video: O3VOuWrCsIY
start: 114.7
end: 329.0
moments:
- at: 114
  label: Un dashboard, muchos usuarios
- at: 133
  label: Pon una notificación en un widget
- at: 187
  label: El límite y el filtro que conserva
- at: 246
  label: Alertas para gerentes y en el móvil
- at: 263
  label: Anota un widget en Chatter
questions:
- q: "¿Cuántas notificaciones puede tener un usuario de CRM Analytics?"
  a: Diez a la vez. Cada una ejecuta una consulta según su horario, así que pide conservar solo las que de verdad se usan.
- q: Dos usuarios ponen una alerta en el mismo número, pero obtienen resultados distintos. ¿Por qué?
  a: Una notificación guarda los filtros que estaban activos al crearla. Una puede vigilar toda la empresa y la otra solo un estado, y la seguridad a nivel de fila también puede diferir.
- q: "¿Puedes poner una notificación en cualquier widget del dashboard?"
  a: En casi todos, pero no en líneas de tiempo ni en tablas de valores. Usa un número o un gráfico que muestre la medida.
links:
- title: 'Trailhead: personaliza tu analítica'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_exploration_dashboard_navigation/wave_personalize_your_analytics
---
Una notificación revisa un número por ti, así que nadie tiene que abrir el dashboard todos los días.

1. En el modo de vista, abre el menú de un número o un gráfico y elige **Set Notification**.
2. Escribe la condición, por ejemplo suma del monto mayor que 76 millones.
3. Elige cada cuánto se revisa y si quieres el correo solo la primera vez.
4. Guarda. Para probar, usa un límite muy bajo para que llegue el correo.

La alerta recuerda los filtros activos. Si primero filtras por Oregon, vigilas Oregon y no toda la empresa. Por eso cada usuario crea la suya. Cada persona puede tener diez.

En 2021 había que iniciar sesión como un gerente para crearle una alerta. Ahora puedes agregar destinatarios que tengan acceso al dashboard.

**Annotate**, en el mismo menú, sirve para conversar. Escribe un comentario, menciona a una persona o un grupo y adjunta una captura. También aparece en Chatter. Sirve además para dar comentarios mientras se construye un dashboard.
