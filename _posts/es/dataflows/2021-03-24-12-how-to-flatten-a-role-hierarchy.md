---
title: 'Flatten de una jerarquía de roles: cómo funciona'
description: El nodo flatten escribe en un campo todos los gerentes por encima de un rol. Mira cómo una tabla padre-hijo se vuelve ruta y por qué la seguridad lo necesita.
lang: es
section: dataflows
number: 12
slug: how-to-flatten-a-role-hierarchy
nav: Aplana una jerarquía
icon: network
permalink: "/es/dataflows/how-to-flatten-a-role-hierarchy/"
video: RMf50gmKnng
start: 925.9
end: 1215.1
moments:
- at: 925
  label: Cuándo necesitas flatten
- at: 976
  label: Una jerarquía pequeña en papel
- at: 1017
  label: La misma jerarquía como tabla
- at: 1046
  label: Lo que agrega flatten
- at: 1121
  label: Une la ruta a tu dataset
- at: 1169
  label: Cómo los gerentes ven las filas de su equipo
questions:
- q: "¿Qué hace la transformación flatten?"
  a: 'Lee una tabla de nodos y padres y da a cada nodo dos campos nuevos: una lista multivalor de todos los que están arriba y la misma ruta como texto.'
- q: "¿Cómo permites que los gerentes vean los registros de todos los que están debajo?"
  a: Aplana la jerarquía de roles, une los roles al propietario de cada registro y escribe un predicado de seguridad que compruebe si el rol del usuario está en esa lista.
- q: "¿Qué jerarquías además de los roles puedes aplanar?"
  a: Cualquiera con un campo padre, como cuentas padre, familias de producto o territorios.
snippets:
- title: Aplana los roles de usuario
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath",
          "include_self_id": false
        }
      }
    }
links:
- title: 'Salesforce Ben: resumen de las transformaciones de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
En Salesforce, cada rol conoce solo a su padre directo. Una tabla dice que Z reporta a V, y V a M, pero ninguna fila dice que Z también está bajo M.

Flatten sube esa escalera y escribe toda la ruta en una fila. Para Z el resultado es "V, M". Para un rol en la cima no hay nadie arriba.

Se vuelve útil cuando lo unes a tus datos:

1. Lee y aplana los roles de usuario.
2. Une el resultado a los usuarios por rol.
3. Une los usuarios a las oportunidades por propietario.

Ahora cada oportunidad lleva la lista de roles por encima de su propietario. M puede no ser dueño de ninguna venta, pero el rol de M está en cada fila del equipo, así que una regla de seguridad puede dejar que M las vea.

Un ajuste causa confusión. De forma predeterminada, la lista tiene solo los roles de arriba, no el propio rol. Activa **Include self ID** si necesitas ambos, o agrega el propietario del registro a tu regla de seguridad.
