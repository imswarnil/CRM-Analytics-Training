---
title: Deja que algunos usuarios vean todas las filas
nav: Quién ve todo
description: 'Da acceso total a diez personas sin cambiar roles: un campo en el usuario, un campo constante en el dataset y una línea más en el predicado.'
lang: es
section: security
number: 5
slug: how-to-let-some-users-see-all-rows
icon: scan-eye
permalink: "/es/security/how-to-let-some-users-see-all-rows/"
video: bMAmFPI1qLY
start: 477.1
end: 603.8
moments:
- at: 477
  label: Quién necesita verlo todo
- at: 501
  label: Agrega un campo al objeto User
- at: 537
  label: Actívalo para diez personas
- at: 549
  label: Agrega el mismo valor a cada fila
questions:
- q: Un analista bajo en la jerarquía de roles debe ver todas las filas. ¿Cómo lo haces sin un rol nuevo?
  a: Agrega en User un campo que marque a esas personas, un campo constante con el mismo valor en cada fila y un "o" en el predicado que compare ambos.
- q: Un predicado usa un campo personalizado de User y ahora las consultas fallan. ¿Qué revisas?
  a: Analytics Cloud Security User necesita acceso de lectura a ese campo, porque CRM Analytics lo lee con ese usuario.
snippets:
- title: Propietario, jerarquía de roles o acceso total
  lang: text
  code: '''OwnerId'' == "$User.Id" || ''Owner.Role.Roles'' == "$User.UserRoleId" || ''SeeAll'' == "$User.See_All_Data__c"

    '
---
En la mayoría de las empresas algunas personas deben ver todo aunque no estén arriba: un analista de operaciones, alguien de finanzas, un administrador. No las muevas en la jerarquía de roles por eso. Usa una marca.

1. Agrega un campo al objeto **User**, por ejemplo `See_All_Data__c`.
2. Ponlo en `Yes` para las diez personas y déjalo vacío para el resto.
3. En la receta o el dataflow, agrega un campo `SeeAll` con el valor `Yes` a **cada** fila.
4. Agrega una tercera condición al predicado: el `SeeAll` de la fila es igual al `See_All_Data__c` del usuario.

Cada fila dice Yes. Para las diez personas la condición es verdadera en cada fila, así que ven todas. Para los demás es falsa, y las condiciones de propietario y rol deciden como antes.

Da a Security User acceso de lectura al campo nuevo, o el predicado no podrá leerlo.

Después de cambiar la marca, la persona tiene que cerrar sesión y entrar de nuevo. El valor se lee una vez por sesión.
