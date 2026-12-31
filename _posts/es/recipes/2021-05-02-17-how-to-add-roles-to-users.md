---
title: Agrega roles aplanados a los usuarios para seguridad
nav: Usuarios con roles
description: Une una vez los roles aplanados con el objeto User y guárdalo. Reutiliza ese dataset donde un registro tenga propietario y necesite seguridad por fila.
lang: es
section: recipes
number: 17
slug: how-to-add-roles-to-users
icon: user-check
permalink: "/es/recipes/how-to-add-roles-to-users/"
video: r3jIhCy0wcw
start: 280.7
end: 446.7
moments:
- at: 280
  label: Trae el objeto User
- at: 305
  label: Un usuario, un rol
- at: 333
  label: Relaciona ID de rol con ID de rol
- at: 358
  label: Revisa el resultado
- at: 383
  label: Créalo una vez para todos los datasets
questions:
- q: "¿Qué campos conectan un usuario con los roles aplanados?"
  a: UserRoleId en User e Id en User Role. Cada usuario tiene como máximo un rol, así que el lookup encuentra una fila o ninguna.
- q: Después de agregar los roles aplanados, algunos usuarios tienen la lista vacía. ¿Es un error?
  a: Normalmente no. Pueden no tener rol, o un rol en la cima sin nadie encima. Decide quién debe ver los registros que son suyos.
---
La lista de roles tiene que llegar a los registros, y el camino pasa por el propietario.

1. En la receta con los roles aplanados, agrega el objeto **User** como entrada.
2. Únelos con los usuarios a la izquierda. Relaciona el ID de rol del usuario con el ID del rol.
3. Usa un lookup normal. Un usuario tiene un rol, así que no necesitas la opción de varios valores.
4. Da a los campos nuevos un prefijo como "Roles".
5. Escribe el resultado en un dataset llamado "Users with Roles".

Desde ahora, busca el propietario de cualquier registro en este dataset y no en el objeto User normal. Oportunidades, casos y tareas reciben la lista de roles de la misma forma.

Hazlo antes de crear otros datasets. Agregarlo después implica editar cada receta.

Prográmala antes de las recetas que la leen. Cuando alguien cambie de rol, el acceso lo sigue solo después de que corran ambas.

La unión solo agrega el campo. El predicado de seguridad del dataset final es lo que limita las filas.
