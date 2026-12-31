---
title: Aplana la jerarquía de roles en una receta
nav: Aplana los roles
description: Usa la transformación Flatten en UserRole para listar cada rol por encima de otro. Aprende qué tienen las dos columnas nuevas y qué cambia incluir el propio.
lang: es
section: recipes
number: 16
slug: how-to-flatten-the-role-hierarchy
icon: network
permalink: "/es/recipes/how-to-flatten-the-role-hierarchy/"
video: r3jIhCy0wcw
start: 32.6
end: 280.9
moments:
- at: 32
  label: Del padre a la ruta completa
- at: 88
  label: Carga el objeto User Role
- at: 127
  label: Elige Flatten
- at: 153
  label: Incluir el ID del registro o no
- at: 178
  label: Nombra las dos columnas nuevas
- at: 240
  label: Lo que muestra la vista previa
questions:
- q: Flatten da dos columnas. ¿Cuál es la diferencia?
  a: Hierarchy Nodes es un campo multivalor con un ID por cada ancestro, y lo usa un predicado de seguridad. Hierarchy Path es texto simple con barras, para que lo lean las personas.
- q: "¿Qué cambia si incluyes el ID del registro en una jerarquía de roles aplanada?"
  a: Cada rol pasa a estar en su propia lista. Con un predicado sobre esa lista, las personas del mismo rol pueden ver los registros unas de otras.
links:
- title: 'Salesforce Blogger: aplana una jerarquía de cuentas con recetas'
  url: https://www.salesforceblogger.com/2022/07/13/multi-level-account-hierarchy-flatten-aggregate-join-transform-and-report/
---
El rol C reporta a B, y B a A. Salesforce guarda solo el padre directo. La seguridad necesita la cadena completa, para que A y B puedan ver lo que es de C.

1. Crea una receta y carga el objeto **User Role**. Necesitas tres campos: ID, nombre e ID del rol padre. Si no está en la lista, agrégalo primero a la sincronización.
2. Agrega un nodo Transform y selecciona la columna **ID** del rol.
3. Haz clic en **Flatten** y elige el ID del rol padre como columna padre.
4. Decide si el ID del propio rol va en la lista.
5. Nombra las dos columnas nuevas y haz clic en Apply.

Una columna es la lista multivalor. La otra es la misma cadena como texto, con barras. La vista previa puede mostrar un solo ID en la lista. Lee la ruta para comprobarlo.

Una columna de ID confunde a los usuarios, así que márcala como campo de sistema para ocultarla.

Los mismos pasos sirven para cuentas padre o cualquier objeto que apunte a su propio padre.
