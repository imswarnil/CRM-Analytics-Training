---
title: Pontue linhas com Discovery Predict em uma receita
nav: Discovery Predict
description: Adicione uma previsão do Einstein Discovery a cada linha de um dataset. Escolha a previsão implantada, mapeie os campos e quantos motivos incluir.
lang: pt
section: recipes
number: 21
slug: how-to-score-rows-with-a-prediction
icon: wand-sparkles
permalink: "/pt/recipes/how-to-score-rows-with-a-prediction/"
video: 2wrjldh2BIE
start: 15.4
end: 118.8
moments:
- at: 15
  label: Uma receita com uma previsão
- at: 41
  label: Mapeie os campos
- at: 65
  label: Principais preditores e melhorias
- at: 97
  label: Os passos em resumo
questions:
- q: O que você precisa antes de usar Discovery Predict em uma receita?
  a: Uma previsão implantada e uma coluna para cada campo que o modelo espera. Se os nomes forem diferentes, você os liga no passo de mapeamento.
- q: Por que pontuar linhas em uma receita se a previsão já está na página do registro?
  a: Uma página de registro ajuda com um registro. Pontuações em um dataset permitem ordenar, filtrar e desenhar todos juntos, por exemplo os negócios mais em risco.
links:
- title: 'Salesforce Blogger: o nó predict em receitas'
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Se você tem uma previsão do Einstein Discovery, uma receita pode aplicá-la a cada linha e salvar a pontuação como um campo normal.

1. Carregue o dataset que você quer pontuar.
2. Adicione um nó Transform e escolha **Discovery Predict**.
3. Escolha a previsão implantada.
4. Mapeie os campos. O modelo do exemplo espera cinco, como item, mês e promoção. Confira cada par, mesmo que os nomes sejam iguais.
5. Escolha quantos preditores principais adicionar, até três, e se quer adicionar melhorias. Melhorias não funcionam com todo tipo de modelo.
6. Clique em Apply e adicione um nó de saída.

As colunas novas são a pontuação, os principais motivos com o efeito deles e as ações sugeridas.

Só adicione os motivos se um dashboard os mostrar. Cada um traz mais colunas.

As pontuações têm a idade da última execução. Se o modelo ou os dados mudarem, rode a receita de novo antes de alguém usar os números.
