---
title: Boas práticas de dataflow e problemas comuns
description: Como lidar com níveis de detalhe diferentes, preencher datas faltantes com um calendário e decidir o que fica no dataflow e não no dashboard.
lang: pt
section: dataflows
number: 16
slug: best-practices-and-common-problems
nav: Boas práticas
icon: badge-check
permalink: "/pt/dataflows/best-practices-and-common-problems/"
video: RMf50gmKnng
start: 1561.4
end: 1738.2
moments:
- at: 1561
  label: Dados em níveis de detalhe diferentes
- at: 1600
  label: Preencha datas com um calendário
- at: 1640
  label: Escolha o nó certo
- at: 1670
  label: Combine os dados antes do dashboard
- at: 1700
  label: Campos em comum em todo dataset
- at: 1710
  label: Onde ler mais
questions:
- q: Cotas são mensais e oportunidades são negócios individuais. Como você combina os dois?
  a: Leve os dois ao mesmo nível primeiro, por exemplo somando as oportunidades por proprietário e mês. Juntá-los direto repete a cota em cada negócio e deixa o total alto demais.
- q: Um gráfico de linha pula os meses sem vendas. Como resolver?
  a: Use fill() em SAQL para adicionar as datas que faltam, ou mantenha um dataset de calendário com todas as datas e junte seus dados a ele.
- q: Por que adicionar campos como região e proprietário a todos os datasets?
  a: Fontes de dados conectadas precisam de um campo que exista nos dois datasets. Com campos em comum, um filtro vale para todos os gráficos sem binding.
links:
- title: 'Trailhead: estude a camada de dados'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Níveis de detalhe diferentes.** Metas são por mês, negócios são por negócio. Se você os juntar direto, a meta se repete em cada negócio. Leve os dois ao mesmo nível primeiro. As receitas têm um passo de agregação que deixa isso mais fácil que em um dataflow.

**Datas faltando.** Um mês sem vendas não existe nos dados, então um gráfico o pula. Uma solução é um arquivo CSV com todas as datas dos anos passados e futuros. Use como origem esquerda e junte seus dados a ele. O SAQL também tem uma função `fill` que faz isso no gráfico.

Três bons hábitos:

1. Combine os dados antes do dashboard. Assim ele precisa de menos SAQL.
2. Crie campos no dataflow ou na receita, para todos os gráficos usarem a mesma regra.
3. Coloque os mesmos campos de lookup, como região e proprietário, em todos os seus datasets. Assim você os conecta em um dashboard com poucos cliques.

Tenha por perto o guia oficial de integração de dados. Ele lista todos os nós e configurações.
