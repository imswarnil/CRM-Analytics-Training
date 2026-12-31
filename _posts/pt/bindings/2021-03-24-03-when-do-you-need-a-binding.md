---
title: Você precisa de um binding? Três escolhas
description: Faceting, fontes de dados conectadas e configurações de facet resolvem a maioria das interações com cliques. Veja quais ainda pedem binding no JSON.
lang: pt
section: bindings
number: 3
slug: when-do-you-need-a-binding
nav: Quando precisa
icon: git-compare
permalink: "/pt/bindings/when-do-you-need-a-binding/"
video: vVw8j_tw7KQ
start: 769.0
end: 989.9
moments:
- at: 769
  label: Três formas de conectar widgets
- at: 800
  label: Conecte dois datasets
- at: 852
  label: Uma conexão por campo compartilhado
- at: 881
  label: Escolha quais consultas escutam
- at: 935
  label: O que sobra para bindings
questions:
- q: Um gráfico precisa ignorar a seleção de outro gráfico. Você precisa de binding?
  a: Não. Abra as configurações de faceting da consulta e inclua ou exclua as consultas que quiser.
- q: Dê dois exemplos em que só um binding funciona.
  a: Mudar o agrupamento ou a medida de um gráfico a partir de um toggle, e passar os resultados de uma consulta para uma propriedade, como o rótulo de um gráfico.
- q: O que é uma interaction na documentação da Salesforce?
  a: É o nome novo de binding. A Salesforce mudou a palavra no Spring '20, mas a maioria ainda diz binding.
links:
- title: 'Interactions: limitações'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-limitations.html
---
Bindings já foram a resposta para quase tudo. Hoje, veja primeiro as ferramentas mais simples, porque são mais fáceis de criar e de passar adiante.

1. **Faceting.** Consultas no mesmo dataset se filtram sem nenhum trabalho.
2. **Fontes de dados conectadas.** Dois datasets com um campo em comum, como setor, podem ser ligados no designer. Faça uma conexão para cada campo em que as pessoas clicam.
3. **Configurações de facet de uma consulta.** Escolha all, include, exclude ou none para decidir a quais outras consultas ela reage.

O que sobra para um binding é uma mudança na própria consulta ou no widget: outro agrupamento, outra medida, um rótulo que segue a seleção ou um filtro que precisa passar de um dataset detalhado para um nível acima.

Faça uma pergunta antes de começar: estou só filtrando ou estou mudando o gráfico? Para filtrar, as três primeiras ferramentas normalmente bastam.

A documentação da Salesforce hoje chama bindings de "interactions". As duas palavras significam a mesma coisa.
