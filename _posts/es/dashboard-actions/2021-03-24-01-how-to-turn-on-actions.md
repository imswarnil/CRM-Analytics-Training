---
title: Activa las acciones de un dataset
description: Las acciones permiten abrir o actualizar un registro de Salesforce desde un dashboard. Se configuran una vez en el dataset y sirven en lentes y dashboards.
lang: es
section: dashboard-actions
number: 1
slug: how-to-turn-on-actions
nav: Activa las acciones
icon: mouse-pointer-click
permalink: "/es/dashboard-actions/how-to-turn-on-actions/"
video: vr5qqwdUbac
start: 4.6
end: 169.6
moments:
- at: 4
  label: Qué le da una acción al usuario
- at: 44
  label: Qué campos necesitan un menú
- at: 87
  label: Busca el dataset detrás del dashboard
- at: 114
  label: Qué muestra la página del dataset
- at: 138
  label: Abre Configure Actions
questions:
- q: "¿Dónde configuras las acciones, en el dashboard o en el dataset?"
  a: En el dataset, para un campo elegido. Así cada lente y dashboard que muestre ese campo del dataset tendrá el menú.
- q: "¿Qué necesitas saber antes de configurar una acción?"
  a: En qué campo hará clic el usuario, qué objeto de Salesforce debe abrir y qué campo del dataset guarda el ID de ese registro.
---
Un dashboard muestra un problema, y el usuario quiere corregirlo. Sin acciones, copia el nombre de la cuenta, va a Salesforce y busca. Con acciones, un pequeño menú junto al nombre abre el registro.

Esto se configura en el **dataset**, no en el dashboard. Hazlo una vez y el menú aparece en cada lente y dashboard que muestre ese campo de ese dataset.

Primero decide qué campos lo necesitan. Pregunta a los usuarios o mira las tablas que más usan. Los habituales son el nombre de la cuenta y el de la oportunidad.

1. Comprueba qué dataset usa el dashboard.
2. En Analytics Studio, búscalo, abre su menú y elige **Edit**.
3. La página muestra el nombre de API, de dónde vienen los datos, dónde se usan y su seguridad.
4. Presiona **Configure Actions**.

Si un dashboard usa dos datasets, cada uno necesita su propia configuración. Haz de esto el último paso cada vez que crees un dataset, después de definir las etiquetas y los formatos de los campos.
