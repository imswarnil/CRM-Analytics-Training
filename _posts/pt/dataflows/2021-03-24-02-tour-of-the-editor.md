---
title: 'Editor de dataflow: um tour rápido'
description: Abra o editor de dataflow pelo Data Manager, busque um nó em uma tela cheia e saiba quais dataflows já existem na sua org e quem os criou.
lang: pt
section: dataflows
number: 2
slug: tour-of-the-editor
nav: Tour pelo editor
icon: scan-search
permalink: "/pt/dataflows/tour-of-the-editor/"
video: fiVVRLc58Yw
start: 205.1
end: 423.4
moments:
- at: 205
  label: Ache seus dataflows no Data Manager
- at: 231
  label: Os botões de transformação
- at: 261
  label: Trabalhe com mais de um dataflow
- at: 301
  label: Os três campos que vamos adicionar
- at: 392
  label: Busque um nó na tela
questions:
- q: Você abre um dataflow com 150 nós. Como acha a parte que cria um dataset?
  a: Busque o nó register pelo nome do dataset e siga a origem dele para trás, nó por nó. Isso mostra cada passo que alimenta o dataset.
- q: Por que uma org tem dataflows que ninguém da equipe criou?
  a: Toda org começa com um dataflow padrão do Salesforce, e apps feitos de um modelo, como o Sales Analytics, trazem o próprio.
links:
- title: 'Trailhead: extraia dados do Salesforce para o CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Os dataflows ficam no Data Manager, ao lado das receitas. Na maioria das orgs você vai ver três tipos: o dataflow padrão do Salesforce, um para cada app de modelo instalado e os que sua equipe criou. Com a sincronização de dados ligada, você pode ter vários e escolhe a qual deles um dataset novo pertence.

Clique em um dataflow e você vê uma tela. Cada caixa é um nó que faz uma coisa, e as setas mostram a ordem. Os botões no topo adicionam nós novos.

Um dataflow de verdade pode ser muito largo. Não fique arrastando para procurar. Digite parte do nome do nó na caixa de busca e a tela vai até ele.

Os próximos exercícios adicionam três campos a um dataset de oportunidades:

1. Um nome de estágio com um número na frente, para os estágios ordenarem na ordem de venda.
2. A idade de cada oportunidade em dias.
3. A data e a hora da execução, para um dashboard mostrar o quão atuais são os dados.
