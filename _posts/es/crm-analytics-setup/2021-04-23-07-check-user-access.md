---
title: "Revisa el acceso de un usuario a CRM Analytics"
description: "Abre un usuario en Configuración y revisa dos listas: licencias de conjuntos de permisos y conjuntos de permisos asignados. El usuario necesita ambos."
lang: es
section: crm-analytics-setup
number: 7
slug: check-user-access
nav: "Revisar el acceso"
icon: user-check
permalink: /es/crm-analytics-setup/check-user-access/
video: "0UrasqsdHXU"
start: 442
end: 518
moments:
  - at: 442
    label: "Abre el usuario en Configuración"
  - at: 457
    label: "Revisa la licencia"
  - at: 487
    label: "Revisa el conjunto de permisos"
questions:
  - q: "Un usuario tiene la licencia pero no ve un dashboard. ¿Qué revisas?"
    a: "Primero el conjunto de permisos, luego si la app está compartida con el usuario y después el predicado de seguridad del dataset, que puede ocultar todas las filas."
  - q: "¿Cómo darías acceso a 200 usuarios a la vez?"
    a: "Abre el conjunto de permisos, elige Manage Assignments y selecciona muchos usuarios juntos. Para listas más grandes, carga las asignaciones con Data Loader."
snippets:
  - title: "SOQL: ¿qué licencias tiene este usuario?"
    lang: text
    code: |
      SELECT PermissionSetLicense.MasterLabel
      FROM PermissionSetLicenseAssign
      WHERE Assignee.Username = 'ana@example.com'
  - title: "SOQL: ¿qué conjuntos de permisos tiene este usuario?"
    lang: text
    code: |
      SELECT PermissionSet.Label
      FROM PermissionSetAssignment
      WHERE Assignee.Username = 'ana@example.com'
        AND PermissionSet.IsOwnedByProfile = false
---
Cuando alguien diga que Analytics no le funciona, empieza por su registro de usuario.

1. En Configuración, abre Users y haz clic en el nombre de la persona.
2. Busca **Permission Set License Assignments**, las licencias asignadas. Ahí debería estar CRM Analytics Plus. El usuario del video también tiene una licencia de Sales Analytics, que cubre una app ya hecha y no el producto completo.
3. Busca **Permission Set Assignments**, los conjuntos de permisos asignados. Debería aparecer al menos uno con permisos de Analytics.
4. Haz clic en un conjunto de permisos, abre System Permissions y baja para ver qué permisos de Analytics están marcados. El conjunto de administrador predeterminado tiene casi todos.

Lo que más se encuentra es una licencia sin conjunto de permisos. La licencia sola no basta.

Busca también el problema contrario. El conjunto de administrador predeterminado es fácil de asignar y da un control muy amplio. Si lo tiene un lector, cámbialo por uno más pequeño. Para muchos usuarios, las consultas de la pestaña Ejemplos de código son más rápidas que ir haciendo clic.
