---
title: Inserta un dashboard en una página de cuenta
description: Edita la página de cuenta en Lightning App Builder, arrastra el componente CRM Analytics Dashboard y elige el dashboard que se mostrará.
lang: es
section: embed-dashboards
number: 2
slug: how-to-add-one-to-an-account-page
nav: Ponlo en una página
icon: app-window
permalink: "/es/embed-dashboards/how-to-add-one-to-an-account-page/"
video: keuwXKOcp1g
start: 138.5
end: 261.4
moments:
- at: 138
  label: 'Dos partes: colocarlo y filtrarlo'
- at: 168
  label: Abre una cuenta
- at: 200
  label: Edita la página y agrega el componente
- at: 227
  label: Elige el dashboard correcto
- at: 240
  label: Diseña un dashboard para este espacio
questions:
- q: "¿Qué herramienta usas para poner un dashboard en una página de registro?"
  a: Lightning App Builder. Abre un registro, elige Edit Page y arrastra el componente CRM Analytics Dashboard a la página. Luego guarda y activa la página si es nueva.
- q: Algunos usuarios ven el dashboard insertado y otros ven un error. ¿Por qué?
  a: La página la ven todos, pero el dashboard necesita licencia de CRM Analytics y acceso a su app. Oculta el componente a los demás con una regla de visibilidad.
---
No necesitas código para poner un dashboard en una página de registro.

1. En Salesforce, ve a Accounts y abre cualquier cuenta. Si la lista está vacía, cámbiala de Recently Viewed a All Accounts.
2. Abre el menú de engranaje arriba a la derecha y elige **Edit Page**. Se abre Lightning App Builder.
3. Busca el componente de dashboard de analítica en la lista de la izquierda. En 2021 todavía se llamaba Einstein Analytics.
4. Arrástralo al lugar de la página donde lo quieras.
5. Puede que seleccione un dashboard que abriste hace poco. Si no es el correcto, busca el tuyo en el panel de la derecha.

Un dashboard grande hecho para pantalla completa se ve mal en media página. Crea uno aparte para este lugar, con pocos números y uno o dos gráficos.

En este punto el dashboard muestra todas las cuentas juntas. El siguiente paso es el filtro que lo limita al registro en pantalla.
