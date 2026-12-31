---
title: Crea un diseño para teléfono de un dashboard
description: Crea el diseño móvil como último paso del dashboard, quita lo que un teléfono no necesita y pruébalo en la app móvil de CRM Analytics.
lang: es
section: mobile
number: 1
slug: how-to-create-a-phone-layout
nav: Diseño para teléfono
icon: smartphone
permalink: "/es/mobile/how-to-create-a-phone-layout/"
video: xX95CqeAAwY
start: 3.9
end: 213.6
moments:
- at: 3
  label: Por qué los diseños van al final
- at: 41
  label: Qué muestra un teléfono sin diseño
- at: 97
  label: Crea el diseño de teléfono
- at: 120
  label: Quita y mueve widgets
- at: 142
  label: Revísalo en el teléfono
- at: 164
  label: El diseño de escritorio no cambia
questions:
- q: "¿Cómo decide CRM Analytics qué diseño de dashboard mostrar?"
  a: Compara el dispositivo con las propiedades de dispositivo de cada diseño y toma el que más coincidencias tiene. Si ninguno encaja, usa el primer diseño, normalmente Default.
- q: Si borras un widget del diseño de teléfono, ¿desaparece del escritorio?
  a: No. Se quita solo de ese diseño. Puedes recuperarlo desde la lista de widgets sin usar.
links:
- title: 'Trailhead: lleva CRM Analytics contigo con dashboards móviles'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_take_analytics_on_the_go
---
Un dashboard sin diseño de teléfono igual se abre en un teléfono. La app acomoda los widgets por sí sola, pero el resultado suele verse amontonado.

Hazlo como último paso. Cuando ya tienes dos diseños, cada gráfico nuevo hay que colocarlo a mano en ambos.

1. En el modo de edición, abre arriba el menú de diseños y elige **Manage Layouts**.
2. Crea un diseño nuevo para teléfonos y ponle nombre. Empieza como copia del predeterminado.
3. Quita lo que un usuario de teléfono no necesita, como enlaces de más o un filtro de fecha.
4. Mueve y cambia el tamaño del resto, con el número más importante primero.
5. Guarda y abre el dashboard en la app móvil en un teléfono real. Desliza hacia abajo para actualizar si todavía ves la versión vieja.

Quitar un widget aquí no toca el diseño de escritorio.

Si el teléfono muestra el diseño equivocado, revisa las propiedades de dispositivo de cada uno. Gana el diseño con más propiedades coincidentes.
