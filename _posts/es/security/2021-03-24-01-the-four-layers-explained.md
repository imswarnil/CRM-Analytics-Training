---
title: Las cuatro capas de seguridad de los datasets
nav: Cuatro capas de acceso
description: Inicio de sesión, licencia y permisos, compartir la app y luego las filas. Revisa estas capas en orden cuando un usuario ve demasiado o nada.
lang: es
section: security
number: 1
slug: the-four-layers-explained
icon: layers-2
permalink: "/es/security/the-four-layers-explained/"
video: bMAmFPI1qLY
start: 3.4
end: 134.9
moments:
- at: 3
  label: 'Inicio de sesión: ¿quién eres?'
- at: 28
  label: Licencia y permisos
- at: 68
  label: Acceso a una app
- at: 81
  label: Acceso a las filas
- at: 107
  label: "¿Y los campos sueltos?"
questions:
- q: Dos usuarios abren el mismo dashboard y ven totales distintos. ¿Es un error?
  a: Normalmente no. La seguridad a nivel de fila del dataset da a cada usuario solo las filas que puede ver, así que los totales difieren.
- q: "¿Cómo ocultas un campo sensible a algunos usuarios de CRM Analytics?"
  a: Los datasets no tienen seguridad a nivel de campo. Deja el campo fuera del dataset compartido y crea un segundo dataset con él en una app que solo abran las personas indicadas.
links:
- title: 'Trailhead: controla el acceso y protege tus datos'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
- title: 'Salesforce: guía de seguridad de Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
El acceso en CRM Analytics se decide en cuatro capas, de afuera hacia adentro.

1. **Inicio de sesión.** Eres un usuario de Salesforce y puedes entrar.
2. **Licencia y permisos.** Una licencia de conjunto de permisos y un conjunto de permisos deciden lo que puedes hacer, como ver, explorar o construir.
3. **App.** Los dashboards, lentes y datasets viven en apps. Si una app no está compartida contigo, ni siquiera sabes que existe.
4. **Filas.** Dos personas abren el mismo dashboard. Una ve 10,000 filas y la otra 5,000. Lo decide la seguridad del dataset.

Cuando alguien reporte un problema, repasa las capas en este orden. "No encuentro el dashboard" es la capa tres. "El dashboard está vacío" suele ser la capa cuatro.

La seguridad a nivel de campo de Salesforce no se traslada a un dataset. Si Integration User puede leer un campo de salario y lo agregas a un dataset, todos los que tengan acceso al dataset podrán verlo. Deja fuera esos campos o guárdalos en un dataset aparte.
