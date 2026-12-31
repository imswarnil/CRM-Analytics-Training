---
title: Crie uma receita a partir de objetos do Salesforce
nav: Começar uma receita
description: Comece uma receita, escolha Opportunity, Account e User como entradas e selecione só os campos necessários para o dataset ficar fácil de usar.
lang: pt
section: datasets
number: 8
slug: how-to-create-a-recipe
icon: chef-hat
permalink: "/pt/datasets/how-to-create-a-recipe/"
video: "-0mp2mUjyVI"
start: 1697.9
end: 1884.1
moments:
- at: 1697
  label: O mesmo dataset, de outro jeito
- at: 1740
  label: Abra uma receita nova
- at: 1785
  label: Objetos sincronizados e datasets
- at: 1826
  label: Selecione campos
- at: 1855
  label: As entradas ainda não estão ligadas
questions:
- q: O que você pode usar como entrada de uma receita?
  a: Objetos sincronizados do Salesforce, tabelas sincronizadas de outras conexões e datasets que já existem, inclusive de um envio de CSV. Uma receita pode misturar todos.
- q: Por que não trazer todos os campos para uma receita?
  a: Datasets largos são mais difíceis de explorar, demoram mais para processar e podem ter campos que as pessoas não devem ver. Você pode adicionar um campo depois, quando alguém precisar.
links:
- title: 'Trailhead: preparação de dados e receitas'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Agora crie o mesmo dataset de oportunidades com uma receita.

1. No Data Manager, abra a lista de receitas e crie uma nova. Escolher criar um dataset a partir de dados existentes no Analytics Studio leva ao mesmo lugar.
2. Adicione dados de entrada. A lista mistura objetos sincronizados e datasets, então veja o tipo ou a origem de cada item antes de marcar.
3. Selecione Opportunity, Account e User.
4. Escolha campos de cada objeto e continue.

Você pode pegar todos os campos com um clique, coisa que o criador de datasets não oferece. Serve para um teste rápido. Para trabalho de verdade, escolha. Um objeto com 300 campos dá um dataset que ninguém quer rolar.

Depois desse passo, você vê três nós separados na tela. Nada os liga. Em uma receita, ligá-los é sua tarefa, o que também dá mais controle.

Se um objeto não está na lista, ele ainda não foi sincronizado. Adicione-o à conexão primeiro.
