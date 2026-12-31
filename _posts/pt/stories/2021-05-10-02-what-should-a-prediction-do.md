---
title: 'Caso de vendas diárias: o que a previsão deve fazer?'
nav: 'Caso: vendas diárias'
description: 'Veja o resultado final primeiro: um gerente de loja insere uma venda planejada e recebe a quantidade prevista, os motivos e uma mudança para vender mais.'
lang: pt
section: stories
number: 2
slug: what-should-a-prediction-do
icon: shopping-cart
permalink: "/pt/stories/what-should-a-prediction-do/"
video: yys0c9zPyj4
start: 184.1
end: 450.1
moments:
- at: 184
  label: O objeto Daily Sales
- at: 212
  label: O que um registro diz
- at: 239
  label: Um gerente planeja o mês de maio
- at: 293
  label: Quantidade prevista e motivos
- at: 333
  label: Mude o desconto e salve
- at: 396
  label: O objetivo e a medida
questions:
- q: Por que desenhar a tela do usuário final antes de treinar um modelo?
  a: Ela diz o que prever, para qual registro e em que momento. Também mostra quais campos o usuário pode mudar de fato, e eles precisam estar nos dados de treino.
- q: Qual é a diferença entre os registros de treino e os registros que você pontua?
  a: Os registros de treino estão finalizados, então o resultado é conhecido. Os pontuados ainda estão abertos, e o modelo estima o resultado pelos campos já preenchidos.
links:
- title: 'Trailhead: conheça o Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
O exemplo usa um objeto personalizado chamado Daily Sales. Cada registro tem um mês, uma cidade, um produto, uma promoção, um desconto e a quantidade vendida. São vendas finalizadas, então o resultado é conhecido.

Agora pense em uma gerente de loja em Boston que planeja chapéus para maio. Ela cria um registro sem quantidade, porque ninguém a sabe ainda. Um cartão na página mostra três coisas:

- a quantidade que o modelo espera
- os principais motivos desse número
- uma mudança que deve aumentá-lo, como um desconto de 5%

Ela muda o desconto, salva e tem um plano.

Para chegar lá, você precisa de um objetivo claro. Aqui é vender mais peças, então a medida é a quantidade diária e você quer que ela seja a maior possível. Dinheiro e lucro ficam de fora de propósito.

Anote isso antes de mexer nos dados. Muitos projetos dão errado porque a equipe treina um modelo primeiro e pergunta depois quem vai usar.
