---
title: 'Criador de datasets ou receita: planeje seu dataset'
nav: Planeje o objeto raiz
description: Escolha entre o criador de datasets e uma receita, depois o objeto de que o dataset trata. Essa primeira escolha decide o que cada linha significa.
lang: pt
section: datasets
number: 4
slug: dataset-builder-or-recipe
icon: git-branch
permalink: "/pt/datasets/dataset-builder-or-recipe/"
video: "-0mp2mUjyVI"
start: 703.6
end: 943.6
moments:
- at: 703
  label: Duas ferramentas para dados do Salesforce
- at: 748
  label: O que o criador descobre para você
- at: 789
  label: Comece pelas perguntas de negócio
- at: 857
  label: Escolha o objeto inicial
- at: 901
  label: Por que a conta não chega às oportunidades
questions:
- q: Com qual objeto você começa ao criar um dataset?
  a: O objeto de que o dataset trata, no nível de detalhe mais baixo que você precisa. Para perguntas sobre oportunidades, comece em Opportunity e faça lookup para Account e User.
- q: O que o criador de datasets faz que uma receita não faz?
  a: Ele lê as relações do Salesforce e oferece os objetos pai com as chaves já ligadas. Ele grava os passos em um dataflow. Em uma receita, você escolhe os objetos e confere as chaves do join.
---
Duas ferramentas conseguem combinar objetos do Salesforce. O **criador de datasets** (dataset builder) conhece as relações da sua org, sugere o próximo objeto e salva os passos em um dataflow. Uma **receita** é uma tela visual em que você escolhe os objetos e diz como eles se ligam. Trabalhos novos pertencem às receitas, mas o criador é um bom jeito de aprender como os objetos se relacionam.

Qualquer que seja a escolha, planeje antes. Anote as perguntas que as pessoas fazem: quanto cada proprietário fechou, em qual setor, em qual estado? Essas perguntas mostram o assunto e os campos.

Depois escolha o objeto raiz, a coisa que uma linha representa. Para perguntas de vendas, é a oportunidade. Dali você faz lookup para a conta e o proprietário, porque cada oportunidade tem um de cada.

Começar pelo lado errado é o erro clássico. Uma conta fica acima das oportunidades dela, então um lookup a partir da conta não consegue trazer todas. Escolha primeiro o objeto mais baixo e suba.
