---
title: Usa las reglas de compartir de Salesforce en un dataset
nav: Herencia del compartir
description: La herencia del compartir aplica a un dataset el compartir de Salesforce de un objeto. Aprende dónde activarla, sus límites y por qué necesita respaldo.
lang: es
section: security
number: 2
slug: how-to-use-salesforce-sharing-rules
icon: share-2
permalink: "/es/security/how-to-use-salesforce-sharing-rules/"
video: bMAmFPI1qLY
start: 134.7
end: 280.3
moments:
- at: 134
  label: Actívala en Setup
- at: 179
  label: Configúrala en el dataset
- at: 209
  label: Conoce los límites
- at: 236
  label: Pruébala antes que un predicado
- at: 249
  label: Usa las dos juntas
questions:
- q: "¿Por qué un dataset con herencia del compartir aún necesita un predicado de seguridad?"
  a: El compartir no se puede aplicar a usuarios con acceso a muchísimos registros. Para ellos decide el predicado, y el valor predeterminado "false" no muestra ninguna fila.
- q: "¿Qué debe contener un dataset para que funcione la herencia del compartir?"
  a: El Id del objeto cuyo compartir sigue, por ejemplo el Id de la oportunidad si Opportunity es la fuente del compartir.
links:
- title: 'Salesforce: guía de seguridad de Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Tu administrador de Salesforce ya decidió quién puede ver cada oportunidad. La herencia del compartir permite que un dataset siga esas reglas, así que no tienes que escribirlas otra vez.

Se activa en dos lugares:

1. En Setup, abre **Analytics**, luego **Settings**, y selecciona **Inherit sharing from Salesforce**. En las orgs nuevas ya viene activado.
2. Edita el dataset y elige la **sharing source**, por ejemplo Opportunity. El Id de ese objeto debe estar en el dataset.

Si usas sincronización de datos, activa también el compartir del objeto en **Connect**.

No sirve para todos los casos. Solo se admiten algunos objetos, y no cubre a usuarios que ven muchísimos registros. El video dice unas 3,000 filas, así que revisa el límite actual. Los trabajos además tardan un poco más.

Para los usuarios no cubiertos entra el predicado de seguridad. Su valor predeterminado con el compartir es `false`, o sea, ninguna fila. Así los gerentes pueden ver un dashboard vacío mientras su equipo ve datos. Escribe un predicado real para ellos.
