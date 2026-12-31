---
title: Abre un registro de Salesforce desde un dashboard
description: 'Define una acción en el nombre de la oportunidad: el objeto, el campo del dataset con el ID del registro y si se puede abrirlo o usar acciones rápidas.'
lang: es
section: dashboard-actions
number: 2
slug: how-to-open-a-salesforce-record
nav: Abre un registro
icon: external-link
permalink: "/es/dashboard-actions/how-to-open-a-salesforce-record/"
video: vr5qqwdUbac
start: 169.5
end: 283.0
moments:
- at: 169
  label: Elige el campo en el que harán clic
- at: 183
  label: Elige el objeto que se abrirá
- at: 197
  label: El dataset debe tener el ID del registro
- at: 223
  label: Campos para mostrar
- at: 247
  label: Abrir el registro o usar acciones rápidas
questions:
- q: Una acción no abre nada o abre el registro equivocado. ¿Qué revisas primero?
  a: Revisa el campo de ID del registro en la configuración de la acción. Debe contener el ID del objeto que elegiste, como Opportunity ID para Opportunity.
- q: "¿Puede un usuario editar un registro con una acción del dashboard sin tener acceso a él?"
  a: No. La acción se ejecuta con el acceso propio del usuario en Salesforce. Si no puede abrir o editar el registro en Salesforce, la acción no cambia eso.
snippets:
- title: Configuración para el nombre de la oportunidad
  lang: text
  code: |
    Dataset field:              Opportunity Name
    Salesforce object:          Opportunity
    Record ID field:            Opportunity ID
    Display fields:             Opportunity Name
    Open Salesforce record:     on
    Perform Salesforce actions: all actions
---
La meta: cada vez que alguien vea el nombre de una oportunidad, pueda ir a esa oportunidad.

En **Configure Actions**, elige el campo Name y completa el panel:

1. **Salesforce object**: el tipo de registro que quieres abrir, aquí Opportunity.
2. **Record ID field**: el campo del dataset que guarda el ID de ese registro, aquí Opportunity ID.
3. **Display fields**: qué mostrar si el usuario tiene que elegir entre varios registros. Aquí un nombre lleva a una sola oportunidad, así que basta con el nombre.
4. **Open Salesforce record**: actívalo.
5. **Perform Salesforce actions**: permite todas las acciones rápidas del objeto o elige algunas.

También hay opciones para registros en varias orgs y para una URL personalizada con valores de la fila.

La mayoría de los fallos viene del ID. Si la receta quitó Opportunity ID para ahorrar espacio, la acción no tiene nada que abrir. Conserva el campo de ID en el dataset aunque ningún gráfico lo muestre.
