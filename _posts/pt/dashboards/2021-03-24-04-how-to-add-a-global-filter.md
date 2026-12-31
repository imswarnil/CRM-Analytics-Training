---
title: Adicione um filtro global a um dashboard
nav: Painel de filtro global
description: Adicione um painel de filtro global, escolha os campos, trave um valor para quem vê e combine o estilo. Veja também como filtrar cedo acelera.
lang: pt
section: dashboards
number: 4
slug: how-to-add-a-global-filter
icon: funnel
permalink: "/pt/dashboards/how-to-add-a-global-filter/"
video: pBkGxhKw5p4
start: 583.5
end: 830.5
moments:
- at: 583
  label: O que um filtro global faz
- at: 597
  label: 20 milhões de linhas ou 5 milhões
- at: 645
  label: Adicione o painel e os campos
- at: 701
  label: Trave um filtro
- at: 729
  label: Remova o painel e mantenha o filtro
- at: 760
  label: Combine o painel com a página
questions:
- q: Qual é a diferença entre um filtro global e um widget de lista?
  a: Um filtro global aplica a mesma condição a muitas consultas, mas não dispara um selection binding. Um widget de lista tem a própria consulta, e a seleção dele pode filtrar outros widgets ou alimentar um binding.
- q: Como um filtro global pode ajudar no desempenho?
  a: Ele reduz as linhas que cada consulta precisa ler. Com dez gráficos sobre um dataset grande, essa economia conta dez vezes.
- q: Um filtro travado é um jeito de proteger dados?
  a: Não. Ele só fixa o que este dashboard mostra. Para controlar quais linhas um usuário pode ver, use a segurança em nível de linha no dataset.
links:
- title: 'Trailhead: adicione seletores que filtram o dashboard'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
Um filtro global aplica uma condição a muitos gráficos ao mesmo tempo. Ele também poupa trabalho: se o dataset tem 20 milhões de linhas e o filtro deixa 5 milhões, cada gráfico tem menos para calcular.

1. Arraste o painel de filtro para a página e aperte o sinal de mais.
2. Escolha o dataset e depois os campos, como nome da conta e tipo de conta.
3. Nas propriedades, esconda o título e ajuste os filtros por linha para o número que você usa.
4. Defina as cores do campo, do valor e do fundo.

**Travar.** Você pode escolher um valor e travá-lo. Quem vê enxerga o filtro, mas não consegue mudar. No vídeo, o painel é apagado em seguida, e o filtro continua funcionando, só que invisível.

Um filtro escondido gera números que ninguém consegue explicar depois. Se usar, escreva isso em um widget de texto. E não trate como segurança: linhas que as pessoas não podem ver pertencem atrás de um predicado de segurança.
