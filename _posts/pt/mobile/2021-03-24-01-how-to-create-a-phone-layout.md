---
title: Crie um layout de celular para um dashboard
description: Crie o layout móvel como último passo do design, tire o que o celular não precisa e teste no app móvel do CRM Analytics.
lang: pt
section: mobile
number: 1
slug: how-to-create-a-phone-layout
nav: Layout de celular
icon: smartphone
permalink: "/pt/mobile/how-to-create-a-phone-layout/"
video: xX95CqeAAwY
start: 3.9
end: 213.6
moments:
- at: 3
  label: Por que os layouts vêm por último
- at: 41
  label: O que o celular mostra sem um layout
- at: 97
  label: Crie o layout de celular
- at: 120
  label: Remova e mova widgets
- at: 142
  label: Confira no celular
- at: 164
  label: O layout de computador continua igual
questions:
- q: Como o CRM Analytics decide qual layout de dashboard mostrar?
  a: Ele compara o aparelho com as propriedades de dispositivo de cada layout e pega o que tem mais propriedades em comum. Se nenhum servir, usa o primeiro layout, normalmente Default.
- q: Se você apagar um widget do layout de celular, ele some do computador?
  a: Não. Ele é removido só daquele layout. Você pode trazê-lo de volta pela lista de widgets não usados.
links:
- title: 'Trailhead: leve o CRM Analytics com você com dashboards móveis'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_take_analytics_on_the_go
---
Um dashboard sem layout de celular ainda abre no celular. O app organiza os widgets sozinho, mas o resultado costuma ficar apertado.

Faça isso como último passo. Depois que você tem dois layouts, um gráfico novo precisa ser colocado nos dois à mão.

1. No modo de edição, abra o menu de layout no topo e escolha **Manage Layouts** (gerenciar layouts).
2. Crie um layout novo para celulares e dê um nome. Ele começa como uma cópia do seu padrão.
3. Remova o que um usuário de celular não precisa, como links extras ou um filtro de data.
4. Mova e redimensione o resto, com o número mais importante primeiro.
5. Salve e abra o dashboard no app móvel em um celular de verdade. Puxe para baixo para atualizar se ainda aparecer a versão antiga.

Remover um widget aqui não mexe no layout de computador.

Se o celular mostrar o layout errado, confira as propriedades de dispositivo de cada um. Ganha o layout com mais propriedades em comum.
