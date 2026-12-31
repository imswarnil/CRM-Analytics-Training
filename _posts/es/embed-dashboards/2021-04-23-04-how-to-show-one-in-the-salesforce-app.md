---
title: Muestra un dashboard en la app móvil de Salesforce
description: Cambia la página de registro a su vista de teléfono, agrega de nuevo el dashboard y sus filtros. La app usa entonces el diseño móvil del dashboard.
lang: es
section: embed-dashboards
number: 4
slug: how-to-show-one-in-the-salesforce-app
nav: En el teléfono
icon: tablet-smartphone
permalink: "/es/embed-dashboards/how-to-show-one-in-the-salesforce-app/"
video: keuwXKOcp1g
start: 435.9
end: 643.6
moments:
- at: 435
  label: Escritorio y teléfono van aparte
- at: 452
  label: "¿App de Salesforce o de Analytics?"
- at: 502
  label: Agrega el componente a la página del teléfono
- at: 535
  label: Se usa el diseño móvil
- at: 570
  label: Diseños para iOS y Android
- at: 596
  label: Revisa el resultado
questions:
- q: El dashboard está en la página de cuenta en la computadora, pero falta en el teléfono. ¿Por qué?
  a: La vista de teléfono de la página se configura aparte. Cambia Lightning App Builder a teléfono, agrega ahí el componente y vuelve a definir los filtros.
- q: "¿Qué diseño del dashboard aparece en la app móvil de Salesforce?"
  a: El diseño cuyas propiedades de dispositivo coinciden con el teléfono. La vista previa de Lightning App Builder puede mostrar otro, así que revisa en un teléfono real.
---
Un dashboard que agregaste a la página de escritorio no aparece solo en los teléfonos. La vista de teléfono se configura aparte.

Primero ten claro de qué app hablas. La **app de CRM Analytics** sirve para explorar dashboards y datos. La **app de Salesforce** es donde la gente trabaja con registros. Aquí el dashboard aparece en la cuenta dentro de la app de Salesforce, donde los usuarios pueden tocar y ampliar gráficos, pero hacen menos que en la app de Analytics.

1. Edita la página de cuenta y cambia la vista de escritorio a teléfono.
2. Arrastra el componente de dashboard a la página del teléfono.
3. Agrega de nuevo los filtros, uno por cada dataset. No se copian del escritorio.
4. Guarda y revisa en un teléfono real.

Si el dashboard tiene un diseño móvil, el teléfono lo usa, aunque el editor de la página muestre el de escritorio. Puedes tener un diseño para iOS y otro para Android definiendo la plataforma en cada uno.

Luego abre una cuenta y confirma que solo aparezcan sus oportunidades.
