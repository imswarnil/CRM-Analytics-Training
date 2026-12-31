---
title: 'Alerta de outliers: remover valores extremos?'
nav: Trate os outliers
description: A maioria das lojas vende até 500 peças por dia, poucas linhas mostram 5.000. Veja onde aparece o alerta de outliers e como decidir um valor máximo.
lang: pt
section: stories
number: 11
slug: should-you-remove-outliers
icon: locate
permalink: "/pt/stories/should-you-remove-outliers/"
video: N1Z7GYS16Ug
start: 311.4
end: 492.6
moments:
- at: 311
  label: Onde ficam os alertas
- at: 357
  label: Olhe a distribuição dos valores
- at: 387
  label: Foque nos dias normais
- at: 399
  label: Pergunte ao negócio antes
- at: 431
  label: Compare o modelo depois
- at: 471
  label: Como os números são agrupados
questions:
- q: De onde vêm os outliers em dados de vendas?
  a: De erros de digitação, de eventos especiais como uma liquidação de fechamento ou de poucos clientes muito grandes. Erros podem sair, mas clientes grandes podem precisar de um modelo próprio.
- q: O que você perde ao filtrar outliers dos dados de treino?
  a: O modelo não aprendeu com esses casos, então as previsões para eles não são confiáveis. Anote o limite e diga aos usuários para quais registros o modelo serve.
---
Abra as configurações do modelo para ver os alertas. Para a quantidade diária há um alerta de outliers, e o gráfico de valores o explica. A maioria das linhas fica entre 0 e 500. Algumas mostram 3.000, 4.000 ou até 5.000.

O modelo deve aprender o que acontece em um dia normal. Um punhado de valores enormes pode puxá-lo na direção errada. A ferramenta sugere um máximo de cerca de 2.400.

Não aceite o número de imediato:

1. Ache algumas linhas extremas e mostre ao negócio. Foi um erro, um fechamento de loja, um evento especial?
2. Combinem um máximo e definam no filtro daquela coluna.
3. Rode o modelo de novo e compare a qualidade com a versão anterior.

Só mantenha a mudança se as duas respostas forem boas: o negócio concorda e o modelo melhora.

Na mesma tela você pode mudar como um número é dividido em grupos. O padrão serve para começar.
