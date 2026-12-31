---
title: Conecte um dashboard a componentes Lightning
nav: Eventos Lightning
description: Com o Analytics SDK, um clique no dashboard atualiza um componente Lightning, e um componente pode filtrar o dashboard na mesma página.
lang: pt
section: go-live
number: 4
slug: how-to-connect-lightning-components
icon: plug-zap
permalink: "/pt/go-live/how-to-connect-lightning-components/"
video: "-_XMAbPTbW4"
start: 260.6
end: 338.2
moments:
- at: 260
  label: Para que serve o SDK
- at: 274
  label: Habilidades necessárias
- at: 286
  label: Um clique que outros podem ouvir
- at: 315
  label: Onde ler mais
questions:
- q: Como um componente Lightning pode definir um filtro em um dashboard incorporado?
  a: Ele dispara o evento wave:update com o filtro como string JSON, o developer name do dashboard e o tipo "dashboard".
- q: Quando o SDK é demais para um dashboard incorporado?
  a: Quando você só precisa filtrar pelo registro da página. O componente de dashboard no Lightning App Builder tem uma configuração de filtro para isso e não exige código.
snippets:
- title: Filtrar um dashboard incorporado a partir de um componente Aura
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
- title: 'Salesforce Developers: exemplo do evento update'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
- title: 'Salesforce Developers: exemplo do evento selectionChanged'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example2.html
---
Você pode colocar um dashboard em uma página Lightning sem código. O Analytics SDK é para o passo seguinte: quando o dashboard e outros componentes da página precisam reagir um ao outro.

Ele funciona com eventos, nos dois sentidos:

- **Do dashboard.** Um usuário seleciona uma barra. O dashboard envia `wave:selectionChanged` com as linhas selecionadas, e seu componente pode mostrar o registro correspondente.
- **Para o dashboard.** Um usuário escolhe um valor no seu componente. Ele envia `wave:update`, e o dashboard se filtra.

Você precisa de um pouco de desenvolvimento Salesforce para isso: componentes, eventos e JavaScript. É uma boa habilidade para ter junto com a criação de dashboards, porque pouca gente conhece os dois lados.

Quando um filtro não faz nada, confira primeiro os nomes. O evento precisa do developer name do dashboard e do dataset, não dos rótulos que você vê na tela. Um nome errado normalmente não mostra erro.

Teste a configuração de filtro do componente padrão de dashboard antes de escrever código. Ela basta para muitas páginas de registro.
