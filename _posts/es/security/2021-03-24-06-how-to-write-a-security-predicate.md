---
title: 'Sintaxis del predicado de seguridad: comillas y espacios'
nav: Sintaxis del predicado
description: Comillas simples para el campo, dobles para el valor y un espacio a cada lado del operador. Las reglas de sintaxis que evitan errores de predicado.
lang: es
section: security
number: 6
slug: how-to-write-a-security-predicate
icon: quote
permalink: "/es/security/how-to-write-a-security-predicate/"
video: bMAmFPI1qLY
start: 603.5
end: 674.8
moments:
- at: 603
  label: Cómo se ve la ruta de roles
- at: 632
  label: Espacios, comillas y escapes
- at: 645
  label: Encuentra la guía de seguridad
questions:
- q: "¿Por qué falla el predicado 'Amount'>100?"
  a: Debe haber al menos un espacio a cada lado del operador. La forma correcta es 'Amount' > 100.
- q: "¿Cómo pruebas un predicado de seguridad antes de que los usuarios vean el dataset?"
  a: Inicia sesión como usuarios de distintos tipos, por ejemplo un vendedor, un gerente y alguien sin registros, y compara sus conteos de filas con Salesforce.
snippets:
- title: El mismo predicado en dos lugares
  lang: text
  code: |
    On the dataset's edit page:
    'OwnerId' == "$User.Id"

    Inside dataflow JSON:
    "rowLevelSecurityFilter": "'OwnerId' == \"$User.Id\""
- title: Dos condiciones con paréntesis
  lang: text
  code: '(''Amount'' > 4000 || ''StageName'' == "Closed Won") && ''Region'' == "EMEA"

    '
links:
- title: 'Salesforce: guía de seguridad de Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Los predicados son cortos, y un carácter que falte los rompe. Estas son las reglas que más importan:

- El nombre del campo va entre **comillas simples** y un valor de texto entre **comillas dobles**.
- Pon un **espacio** a cada lado de `==`, `>`, `&&` y `||`.
- Toda la expresión **distingue mayúsculas y minúsculas**: nombres de campo y valores.
- Puede tener como máximo 5,000 caracteres.
- Un apóstrofo dentro de un nombre necesita una barra invertida delante.

Cuando escribes el predicado en el JSON de un dataflow, queda dentro de un texto que ya tiene comillas dobles. Las de adentro necesitan ahí una barra invertida. En la página de edición del dataset no, así que una línea copiada de un lugar al otro hay que cambiarla.

Un error no siempre se avisa al guardar. Los usuarios pueden ser los primeros en encontrarlo, como un error en cada gráfico. Así que abre una lente sobre el dataset justo después de cada cambio.

La lista completa de operadores está al final de la guía de seguridad de Salesforce.
