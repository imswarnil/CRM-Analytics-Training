---
title: "Crea un conjunto de permisos limitado"
description: "Crea un conjunto de permisos para usar, crear y descargar dashboards sin tocar dataflows ni conexiones, y asígnalo a los usuarios."
lang: es
section: setup
number: 8
slug: how-to-create-a-limited-permission-set
nav: "Crear permisos limitados"
icon: user-plus
permalink: /es/setup/how-to-create-a-limited-permission-set/
video: "0UrasqsdHXU"
start: 518
end: 639
moments:
  - at: 518
    label: "Crea un conjunto de permisos nuevo"
  - at: 551
    label: "Elige los permisos del sistema"
  - at: 596
    label: "Asígnalo a los usuarios"
questions:
  - q: "¿Qué permisos necesita quien crea dashboards?"
    a: "Use Analytics, crear y editar dashboards, y crear apps. Agrega el permiso para editar recetas y dataflows solo si también prepara datos."
  - q: "¿Por qué crear tu propio conjunto de permisos en vez de usar el estándar?"
    a: "Los conjuntos estándar pueden dar demasiado o muy poco. El tuyo da solo lo que necesita un rol y es fácil de revisar."
---
Salesforce te da un conjunto predeterminado de administrador y otro de usuario. Uno suele ser demasiado y el otro muy poco, así que creas el tuyo, a medio camino.

1. En Configuración, busca Permission Sets y elige New.
2. Ponle un nombre que diga qué permite, como "Acceso limitado a CRM Analytics".
3. Abre **System Permissions** y elige Edit.
4. Marca lo que necesita el rol. En el ejemplo es usar Analytics, crear apps, crear dashboards y descargar.
5. Deja fuera lo que no necesita: aquí, editar dataflows y agregar conexiones.
6. Guarda y asigna el conjunto a tus usuarios.

Esos usuarios siguen necesitando la licencia de conjunto de permisos. Si ya existen en Salesforce, la licencia y este conjunto son lo único que agregas en Configuración.

Prueba el conjunto antes de repartirlo. Entra como un usuario de prueba y verifica las dos listas: lo que debe funcionar y lo que debe estar bloqueado. Un administrador que prueba con su propia cuenta ve que todo funciona y no aprende nada.
