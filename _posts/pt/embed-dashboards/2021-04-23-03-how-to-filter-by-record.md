---
title: Filtre um dashboard incorporado pelo registro
description: Use Add Dashboard Filter para passar a conta atual a cada dataset, e o dashboard incorporado mostra só essa conta. Repita para todos os datasets.
lang: pt
section: embed-dashboards
number: 3
slug: how-to-filter-by-record
nav: Filtrar por registro
icon: funnel
permalink: "/pt/embed-dashboards/how-to-filter-by-record/"
video: keuwXKOcp1g
start: 261.2
end: 436.2
moments:
- at: 261
  label: Mostre só esta conta
- at: 276
  label: Adicione um filtro de dashboard
- at: 325
  label: Repita para cada dataset
- at: 352
  label: Escolha o operador
- at: 370
  label: Quando usar uma filter string
- at: 409
  label: Altura, título e outras configurações
questions:
- q: Um dashboard incorporado tem três gráficos, mas um ainda mostra todas as contas. Por quê?
  a: Esse gráfico usa outro dataset sem filtro. Adicione um filtro de dashboard para cada dataset do dashboard.
- q: Você deve filtrar um dashboard incorporado pelo nome ou pelo ID da conta?
  a: Pelo ID. Duas contas podem ter o mesmo nome, e um nome pode mudar depois da última carga de dados. O ID é único e nunca muda.
- q: O filtro da incorporação protege os dados?
  a: Não. Ele só escolhe o que mostrar naquela página. Use o compartilhamento do app e a segurança em nível de linha para controlar o que o usuário pode ver.
links:
- title: 'Trailhead: filtre um dashboard incorporado'
  url: https://trailhead.salesforce.com/content/learn/projects/embed-an-einstein-analytics-dashboard-in-lightning-experience/filter-an-embedded-dashboard
---
Um dashboard incorporado precisa saber qual registro está aberto. O construtor de filtros passa esse valor.

1. No Lightning App Builder, selecione o dashboard na página.
2. Mantenha o construtor de filtros selecionado e aperte **Add Dashboard Filter** (adicionar filtro).
3. Escolha o primeiro dataset, o campo nele e o campo correspondente na conta.
4. Mantenha o operador Equals (igual a) e aperte OK.
5. Repita para cada um dos outros datasets.
6. Salve e abra uma conta para testar.

O passo que as pessoas esquecem é o quinto. Este dashboard tem três datasets, então precisa de três filtros. Sem eles, alguns gráficos mostram um cliente e outros mostram a empresa inteira, e nada avisa.

O vídeo filtra pelo nome da conta porque é fácil de acompanhar. O ID da conta é mais seguro, porque nomes podem se repetir.

A outra opção é uma **filter string**, que você digita à mão. Ela é útil em uma página Visualforce ou com uma consulta direta. As demais configurações controlam a altura, o título e se os usuários podem explorar.
