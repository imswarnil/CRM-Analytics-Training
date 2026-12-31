---
title: Conecta un dashboard con componentes Lightning
nav: Eventos Lightning
description: Con el Analytics SDK, un clic en un dashboard puede actualizar un componente Lightning, y un componente puede filtrar el dashboard de la misma página.
lang: es
section: go-live
number: 4
slug: how-to-connect-lightning-components
icon: plug-zap
permalink: "/es/go-live/how-to-connect-lightning-components/"
video: "-_XMAbPTbW4"
start: 260.6
end: 338.2
moments:
- at: 260
  label: Para qué sirve el SDK
- at: 274
  label: Habilidades que necesitas
- at: 286
  label: Un clic que otros pueden oír
- at: 315
  label: Dónde leer más
questions:
- q: "¿Cómo puede un componente Lightning poner un filtro en un dashboard insertado?"
  a: Dispara el evento wave:update con el filtro como cadena JSON, el nombre de desarrollador del dashboard y el tipo "dashboard".
- q: "¿Cuándo es demasiado el SDK para un dashboard insertado?"
  a: Cuando solo necesitas filtrar por el registro de la página. El componente de dashboard en Lightning App Builder tiene un ajuste de filtro para eso y no requiere código.
snippets:
- title: Filtrar un dashboard insertado desde un componente Aura
  lang: js
  code: |
    ({
      showWonDeals: function (component) {
        var filter = {
          datasets: {
            opportunities: [
              { fields: ["StageName"], selection: ["Closed Won"] }
            ]
          }
        };
        var evt = $A.get("e.wave:update");
        evt.setParams({
          value: JSON.stringify(filter),
          devName: component.get("v.dashboardName"),
          type: "dashboard"
        });
        evt.fire();
      }
    })
links:
- title: 'Salesforce Developers: ejemplo del evento update'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
- title: 'Salesforce Developers: ejemplo del evento selectionChanged'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example2.html
---
Puedes colocar un dashboard en una página Lightning sin código. El Analytics SDK es para el siguiente paso: cuando el dashboard y otros componentes de la página deben reaccionar entre sí.

Funciona con eventos, en las dos direcciones:

- **Desde el dashboard.** Un usuario selecciona una barra. El dashboard envía `wave:selectionChanged` con las filas seleccionadas, y tu componente puede mostrar el registro correspondiente.
- **Hacia el dashboard.** Un usuario elige un valor en tu componente. Este envía `wave:update`, y el dashboard se filtra.

Necesitas algo de desarrollo en Salesforce para esto: componentes, eventos y JavaScript. Es una buena habilidad junto a la creación de dashboards, porque pocas personas conocen ambos lados.

Cuando un filtro no hace nada, revisa primero los nombres. El evento necesita el nombre de desarrollador del dashboard y del dataset, no las etiquetas que ves en pantalla. Un nombre equivocado normalmente no muestra ningún error.

Prueba el ajuste de filtro del componente estándar antes de escribir código. Basta para muchas páginas de registro.
