---
title: Predicado de seguridad con la jerarquía de roles
nav: Jerarquía de roles
description: Deja que los gerentes vean los registros de quienes están debajo. El paso flatten lista los roles sobre cada dueño y el predicado busca el tuyo.
lang: es
section: security
number: 4
slug: how-to-follow-the-role-hierarchy
icon: network
permalink: "/es/security/how-to-follow-the-role-hierarchy/"
video: bMAmFPI1qLY
start: 398.6
end: 481.8
moments:
- at: 398
  label: Tu rol está en la ruta
- at: 424
  label: Qué ve un vendedor
- at: 436
  label: Qué ve un gerente
- at: 462
  label: Qué ve el rol más alto
questions:
- q: "¿Cómo permites que un gerente vea las oportunidades de todo su equipo en un dataset?"
  a: Aplana con flatten el objeto UserRole para que cada dueño tenga la lista de roles sobre él, agrégala al dataset y compárala con $User.UserRoleId en el predicado.
- q: En un dataflow, ¿para qué usas flatten?
  a: Para jerarquías, como los roles. Sube por los niveles y guarda todos los padres de cada registro, como campo multivalor para filtros y como una ruta que puedes leer.
snippets:
- title: Registros propios o de roles debajo de ti
  lang: text
  code: '''Owner.Role.Roles'' == "$User.UserRoleId" || ''OwnerId'' == "$User.Id"

    '
- title: Aplana la jerarquía de roles en un dataflow
  lang: json
  code: |
    "Flatten_UserRole": {
      "action": "flatten",
      "parameters": {
        "source": "Extract_UserRole",
        "self_field": "Id",
        "parent_field": "ParentRoleId",
        "multi_field": "Roles",
        "path_field": "RolePath"
      }
    }
links:
- title: 'Salesforce: guía de seguridad de Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Un gerente debe ver sus propios registros y los de todos los que están debajo. Una prueba sobre el propietario sola no puede hacerlo, porque la fila conoce a su dueño y no al gerente del dueño.

Así que el dataset necesita un campo más: la lista de todos los roles por encima del propietario. El paso **flatten** la crea desde la jerarquía de roles de Salesforce, y el trabajo la agrega a cada fila a través del propietario.

El predicado tiene entonces dos condiciones con "o" entre ellas:

- la fila es mía, o
- mi rol está en la lista de roles sobre el propietario.

Toma un equipo pequeño en el que Zoe reporta a Victor y Victor a Maria. Zoe ve solo sus ventas. Victor ve las suyas y las de Zoe. Maria no es dueña de nada y aun así ve todas, porque su rol está por encima de todos los propietarios.

Conserva la primera condición. Sin ella, un vendedor puede no ver sus propias ventas.
