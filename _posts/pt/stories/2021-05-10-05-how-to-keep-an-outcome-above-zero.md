---
title: Diga ao modelo que o resultado não pode ser negativo
nav: Objetivo acima de zero
description: Ao criar um modelo de quantidade, diga que o número é zero ou mais. Veja as outras escolhas das telas de configuração e quando cada uma importa.
lang: pt
section: stories
number: 5
slug: how-to-keep-an-outcome-above-zero
icon: goal
permalink: "/pt/stories/how-to-keep-an-outcome-above-zero/"
video: yys0c9zPyj4
start: 1009.5
end: 1129.4
moments:
- at: 1009
  label: Escolha o resultado e a direção
- at: 1023
  label: O número é zero ou mais?
- at: 1068
  label: Diga não a previsões negativas
- at: 1082
  label: Só insights ou tudo
- at: 1096
  label: Deixe a ferramenta escolher as colunas
questions:
- q: Por que dizer a um modelo que o resultado nunca é negativo?
  a: Sem isso, o modelo pode prever valores como menos 20 peças, o que não faz sentido. A configuração faz ele usar uma forma de regressão própria para contagens.
- q: Quando uma previsão negativa é correta?
  a: Quando o valor real pode ficar abaixo de zero, por exemplo lucro, margem ou variação líquida de clientes. Aí você não deve limitar o resultado a zero ou mais.
links:
- title: 'Trailhead: crie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
A primeira tela pergunta o que você quer melhorar e em que direção. Aqui é a quantidade diária, a maior possível.

Depois vem uma pergunta pequena com efeito real: o valor pode ficar abaixo de zero? Uma loja não vende menos 40 chapéus, e estes dados não têm devoluções. Então escolha a opção para números de zero ou mais. O modelo nunca sugere um resultado impossível.

Seguem mais duas escolhas:

- **Só insights, ou insights e previsões.** Com milhões de linhas, uma primeira execução rápida sem previsões poupa espera. Este dataset tem seis colunas, então rode tudo.
- **Colunas automáticas ou manuais.** O automático é um bom começo, e você pode mudar a seleção depois.

A Salesforce hoje usa a palavra modelo em vez de história, então você clica em **Create Model** no dataset. Algumas telas são diferentes do vídeo, mas o objetivo e a escolha de colunas continuam lá.
