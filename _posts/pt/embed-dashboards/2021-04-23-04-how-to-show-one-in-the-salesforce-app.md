---
title: Mostre um dashboard no app móvel do Salesforce
description: Mude a página de registro para a visão de celular, adicione o componente de dashboard de novo e os filtros. O app usa o layout móvel do dashboard.
lang: pt
section: embed-dashboards
number: 4
slug: how-to-show-one-in-the-salesforce-app
nav: Na página do celular
icon: tablet-smartphone
permalink: "/pt/embed-dashboards/how-to-show-one-in-the-salesforce-app/"
video: keuwXKOcp1g
start: 435.9
end: 643.6
moments:
- at: 435
  label: Computador e celular são separados
- at: 452
  label: App Salesforce ou app Analytics?
- at: 502
  label: Adicione o componente à página do celular
- at: 535
  label: O layout móvel é usado
- at: 570
  label: Layouts para iOS e Android
- at: 596
  label: Confira o resultado
questions:
- q: O dashboard está na página da conta no computador, mas não no celular. Por quê?
  a: A visão de celular da página é configurada à parte. Mude o Lightning App Builder para celular, adicione o componente ali e configure os filtros de novo.
- q: Qual layout do dashboard aparece no app móvel do Salesforce?
  a: O layout cujas propriedades de dispositivo combinam com o celular. A prévia no Lightning App Builder pode mostrar outro, então confira em um celular de verdade.
---
Um dashboard que você adicionou à página no computador não aparece no celular sozinho. A visão de celular é uma configuração separada.

Primeiro deixe claro de qual app você fala. O **app CRM Analytics** serve para explorar dashboards e dados. O **app Salesforce** é onde as pessoas trabalham com registros. Aqui o dashboard aparece na conta dentro do app Salesforce, onde dá para tocar e expandir gráficos, mas fazer menos do que no app Analytics.

1. Edite a página da conta e mude a visão de computador para celular.
2. Arraste o componente de dashboard para a página do celular.
3. Adicione os filtros de novo, um para cada dataset. Eles não são copiados do computador.
4. Salve e confira em um celular de verdade.

Se o dashboard tiver um layout móvel, o celular o usa, mesmo que o editor de páginas mostre o de computador. Você pode ter um layout para iOS e outro para Android definindo a plataforma em cada um.

Depois abra uma conta e confirme que só as oportunidades dela aparecem.
