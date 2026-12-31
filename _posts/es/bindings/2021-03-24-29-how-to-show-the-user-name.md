---
title: Muestra el nombre del usuario conectado en un dashboard
description: Consulta el objeto User de quien mira el dashboard y muestra el nombre en un widget de texto con un binding de result. No hace falta ningún clic.
lang: es
section: bindings
number: 29
slug: how-to-show-the-user-name
nav: Saluda al usuario
icon: user-check
permalink: "/es/bindings/how-to-show-the-user-name/"
video: "-PB3oVmmQy8"
start: 1555.0
end: 1974.7
moments:
- at: 1555
  label: 'El plan: un usuario, un texto'
- at: 1625
  label: Agrega el widget de texto
- at: 1653
  label: Crea una consulta Salesforce Direct
- at: 1739
  label: Filtra por el usuario conectado
- at: 1855
  label: Abre el texto en el editor
- at: 1893
  label: Haz binding al nombre
questions:
- q: "¿Con el acceso de quién corre una consulta directa sobre el objeto User?"
  a: Con el acceso de quien mira el dashboard, no del Integration User. Alguien sin acceso a un campo no verá su valor.
- q: "¿Por qué el saludo usa .result y no .selection?"
  a: Nadie hace clic en la consulta de usuario. Corre al abrir el dashboard y devuelve una fila, así que el binding toma el nombre del result.
- q: "¿Por qué no pones comillas extra alrededor de un binding en un widget de texto?"
  a: Va dentro de un texto que ya tiene comillas. Comillas extra romperían el JSON o se verían en la página.
snippets:
- title: La consulta directa de un usuario
  lang: text
  code: |
    SELECT Id, Name, Username
    FROM User
    WHERE Id = '!{User.Id}'
- title: El widget de texto
  lang: json
  code: '"text": "Hi {{cell(User_Details_1.result, 0, \"Name\").asString()}}, here are your KPIs"

    '
---
"Hi Maria, here are your KPIs" es un detalle pequeño que gusta, y es un buen primer binding de result.

1. Crea una consulta y elige **Salesforce Direct** con el objeto User. Es una consulta en vivo, no un dataset.
2. Cambia a una tabla de valores y deja solo ID, nombre y nombre de usuario.
3. Abre el modo consulta y agrega una condición sobre el ID. El marcador con signo de exclamación representa al usuario conectado.
4. Ejecútala. Debes obtener una fila, la tuya.
5. Agrega un widget de texto, selecciónalo y abre el editor avanzado.
6. Crea una interacción sobre la consulta de usuario: cell, fila 0, el campo name, result, string.
7. Pégala en el texto, entre las palabras.

Prueba con un segundo usuario antes de compartirlo. Verás si cambia el nombre y si tiene acceso a los campos.

Puedes usar la misma consulta en un filtro, por ejemplo para abrir el dashboard con el país del propio usuario.
