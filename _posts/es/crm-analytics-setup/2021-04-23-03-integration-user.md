---
title: "Usuario de integración de Analytics: qué hace"
description: "CRM Analytics lee los datos de Salesforce con el usuario de integración. Dale acceso de lectura a objetos y campos personalizados, y nunca lo elimines."
lang: es
section: crm-analytics-setup
number: 3
slug: integration-user
icon: plug
permalink: /es/crm-analytics-setup/integration-user/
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
---
