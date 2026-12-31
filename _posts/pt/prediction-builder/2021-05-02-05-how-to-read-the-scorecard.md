---
title: Crie uma previsão e leia o scorecard
description: 'Nomeie o campo que guarda a pontuação, crie a previsão e confira o scorecard: a qualidade e os campos que mais influenciam o resultado.'
lang: pt
section: prediction-builder
number: 5
slug: how-to-read-the-scorecard
nav: Criar e ler scorecard
icon: list-checks
permalink: "/pt/prediction-builder/how-to-read-the-scorecard/"
video: xnCiaQRCIX8
start: 489.2
end: 650.8
moments:
- at: 489
  label: O campo que guarda a pontuação
- at: 511
  label: O que o número significa
- at: 529
  label: Revise e crie
- at: 575
  label: Abra o scorecard
- at: 612
  label: Quais campos importam mais
questions:
- q: O que significa uma pontuação 80 em uma previsão de sim ou não?
  a: O modelo vê 80 por cento de chance de a resposta ser sim. É uma probabilidade, não uma promessa, então alguns registros com pontuação alta ainda vão acabar como não.
- q: A qualidade da previsão está perto de 100. Isso é bom?
  a: Desconfie. Muitas vezes significa que um campo entrega a resposta. Veja os preditores mais fortes e remova os que recebem valor depois do resultado.
---
O último passo da configuração pede um rótulo de campo. O Einstein cria um campo personalizado novo no objeto e grava a pontuação nele. Para uma pergunta de sim ou não, a pontuação é um número de 0 a 100: a chance de a resposta ser sim.

Confira a página de resumo e depois crie. O aprendizado leva de alguns minutos a algumas horas, dependendo de quantos dados você tem. Nada é pontuado ainda.

O scorecard responde a duas perguntas:

1. **Quão boa ela é?** Um medidor mostra a qualidade esperada. Baixa demais significa que os dados não explicam bem o resultado. Extremamente alta muitas vezes significa que um campo entrega a resposta.
2. **O que ela aprendeu?** A aba de preditores lista os campos com mais influência. No exemplo, clientes que já pagaram atrasado tendem a fazer de novo, e pagar com cartão de crédito está mais ligado a atraso que transferência bancária.

Mostre os preditores a alguém que conhece o negócio antes de ligar.
