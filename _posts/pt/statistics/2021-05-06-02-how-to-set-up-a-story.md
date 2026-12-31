---
title: 'Configure uma história: objetivo, datas e categorias'
nav: Configurar a história
description: Escolha o que maximizar, o agrupamento de datas certo, deixe um período de fora e decida o que fazer com categorias raras antes de criar a história.
lang: pt
section: statistics
number: 2
slug: how-to-set-up-a-story
icon: sliders-horizontal
permalink: "/pt/statistics/how-to-set-up-a-story/"
video: HqbInfF2-18
start: 128.1
end: 355.3
moments:
- at: 128
  label: O exemplo de vendas no varejo
- at: 173
  label: Crie a história e defina o objetivo
- at: 219
  label: Escolha como agrupar datas
- at: 274
  label: Deixe parte do ano de fora
- at: 301
  label: Valores raros e o grupo Other
- at: 338
  label: Ordem das barras
questions:
- q: Quando você usa month of year em vez de month?
  a: Quando há vários anos e você quer testar sazonalidade. Month of year junta todos os novembros, e month mantém novembro de 2017 e novembro de 2018 separados.
- q: Quantos valores diferentes uma coluna de texto pode ter em uma história?
  a: O limite é de 100 categorias por coluna. Coloque valores raros em Other ou use um nível mais alto para ficar abaixo dele.
links:
- title: 'Trailhead: crie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
O exemplo tem um ano de vendas diárias por cidade, produto, promoção e desconto. O objetivo é maximizar a quantidade diária.

1. No Analytics Studio, abra o menu do dataset e crie uma história.
2. Escolha a coluna e a direção, aqui maximizar.
3. Dê um nome claro. Você vai fazer várias versões, e "Story 3" não diz nada depois.

Depois olhe as colunas.

**Datas** são agrupadas por mês no começo. Por dia dá 365 valores, o que passa do limite de 100. Por ano dá uma única barra aqui. Com vários anos de dados, teste month of year (mês do ano) ou day of week (dia da semana) para achar sazonalidade.

Você também pode definir uma data inicial e final. Isso evita criar um segundo dataset só para deixar dezembro de fora.

**Colunas de texto** listam os valores com a contagem de linhas. Desmarque os que não quer e escolha o que acontece com eles: juntar em Other ou remover as linhas. São escolhas diferentes. Remover linhas muda todas as médias da história.

Hoje o botão diz Create Model, mas as opções são parecidas.
