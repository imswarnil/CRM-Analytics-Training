---
title: "Usuario de integración de Analytics: qué hace"
description: "CRM Analytics lee los datos de Salesforce con el usuario de integración. Dale acceso de lectura a objetos y campos personalizados, y nunca lo elimines."
lang: es
section: setup
number: 3
slug: what-the-integration-user-does
nav: "Usuario de integración"
icon: plug
permalink: /es/setup/what-the-integration-user-does/
video: "0UrasqsdHXU"
start: 124
end: 233
moments:
  - at: 124
    label: "Quién lee tus datos de Salesforce"
  - at: 160
    label: "Da acceso a los campos personalizados"
  - at: 190
    label: "Su idioma define los valores de tus datos"
questions:
  - q: "La sincronización falla porque no puede leer un campo. ¿Cuál es la causa probable?"
    a: "El usuario de integración no tiene acceso de lectura a ese campo. Dale acceso a nivel de campo y ejecuta la sincronización de nuevo."
  - q: "El usuario de integración puede leer muchos registros. ¿Cómo mantienes los datos privados?"
    a: "Su acceso solo decide qué datos entran. Usa el uso compartido de apps y la seguridad a nivel de fila del dataset para limitar lo que ve cada persona."
links:
  - title: "Trailhead: seguridad de datos en CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
Cuando CRM Analytics copia datos de Salesforce, necesita un usuario que los lea. Ese es el usuario de integración de Analytics (Analytics Integration User). Salesforce lo crea por ti. No lo elimines, o las cargas de datos dejarán de funcionar.

De forma predeterminada puede leer la mayoría de los objetos y campos estándar. Los personalizados no los ve automáticamente. Cuando agregues un objeto o campo personalizado:

1. Dale al usuario de integración acceso de lectura al objeto.
2. Dale acceso de lectura a cada campo, con la seguridad a nivel de campo.
3. Ejecuta de nuevo la sincronización y revisa si hay advertencias.

Es lo primero que debes revisar cuando una sincronización se queja de un campo que tú ves sin problema. Aquí tu propio acceso no cuenta.

Este usuario tiene un segundo efecto que sorprende. Su idioma decide el idioma de los **valores** que se cargan, como las etapas de las oportunidades. Si las etapas llegan en inglés y deberían estar en español, revisa el idioma y la configuración regional de este usuario. Los títulos y encabezados del dashboard no dependen de él.
