---
title: Alertas e comentários em widgets
description: Crie uma notificação que manda e-mail quando um número passa de um limite e faça anotações em um widget para discutir com colegas no Chatter.
lang: pt
section: share-dashboards
number: 2
slug: how-to-set-alerts-and-comments
nav: Alertas e comentários
icon: bell
permalink: "/pt/share-dashboards/how-to-set-alerts-and-comments/"
video: O3VOuWrCsIY
start: 114.7
end: 329.0
moments:
- at: 114
  label: Um dashboard, muitos usuários
- at: 133
  label: Crie uma notificação em um widget
- at: 187
  label: O limite e o filtro que ela guarda
- at: 246
  label: Alertas para gerentes e no celular
- at: 263
  label: Anote um widget no Chatter
questions:
- q: Quantas notificações um usuário do CRM Analytics pode ter?
  a: Dez ao mesmo tempo. Cada uma roda uma consulta no agendamento dela, então peça que as pessoas mantenham só as que usam para agir.
- q: Dois usuários criam um alerta no mesmo número, mas recebem resultados diferentes. Por quê?
  a: Uma notificação guarda os filtros ativos quando foi criada. Uma pode observar a empresa toda e a outra só um estado, e a segurança em nível de linha também pode ser diferente.
- q: Dá para criar uma notificação em qualquer widget de dashboard?
  a: Na maioria, mas não em timelines nem em values tables. Use um número ou um gráfico que mostre a medida.
links:
- title: 'Trailhead: personalize seu Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_exploration_dashboard_navigation/wave_personalize_your_analytics
---
Uma notificação confere um número para você, então ninguém precisa abrir o dashboard todo dia.

1. No modo de visualização, abra o menu de um número ou gráfico e escolha **Set Notification** (criar notificação).
2. Digite a condição, por exemplo soma do valor maior que 76 milhões.
3. Escolha com que frequência verificar e se você quer e-mail só na primeira vez.
4. Salve. Para testar, use um limite bem baixo para o e-mail chegar.

O alerta lembra os filtros ativos. Filtre primeiro por Oregon e você observa Oregon, não a empresa toda. Por isso cada usuário cria o seu. Cada pessoa pode ter dez.

Em 2021 era preciso entrar como um gerente para criar um alerta para ele. Hoje você pode adicionar destinatários que têm acesso ao dashboard.

**Annotate** (anotar), no mesmo menu, serve para discussão. Escreva um comentário, mencione uma pessoa ou grupo e anexe uma captura de tela. Ele também aparece no Chatter. Também serve para receber feedback enquanto um dashboard está sendo criado.
