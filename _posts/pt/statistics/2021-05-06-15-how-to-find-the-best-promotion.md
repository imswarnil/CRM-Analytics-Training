---
title: Preveja uma campanha e ache a melhor promoção
nav: Prever e melhorar
description: Informe um cenário, confira a previsão barra por barra e deixe o Einstein Discovery comparar promoções. Saiba também por que ignorar a barra baseline.
lang: pt
section: statistics
number: 15
slug: how-to-find-the-best-promotion
icon: trending-up
permalink: "/pt/statistics/how-to-find-the-best-promotion/"
video: o2_2j4X1KQI
start: 795.5
end: 1019.4
moments:
- at: 795
  label: Informe um cenário
- at: 825
  label: A previsão e os motivos
- at: 891
  label: Confira com o que você sabe
- at: 903
  label: Qual promoção é melhor?
- at: 941
  label: O que é a barra baseline
- at: 973
  label: Salário na idade zero
questions:
- q: O que é uma variável acionável?
  a: Uma coluna que as pessoas podem mudar, como promoção ou desconto. O modelo testa os outros valores dela e sugere o melhor. Uma coluna como cidade pode explicar um resultado, mas ninguém pode mudá-la.
- q: O que é o intercepto de um modelo de regressão?
  a: O valor que ele dá quando todas as entradas são zero. Muitas vezes fica fora dos dados reais, então sozinho não tem significado de negócio.
---
Abra **predictions and improvements** (previsões e melhorias) e descreva uma campanha: maio, San Francisco, cachecóis, um reembolso por correio, 10% de desconto. A resposta é cerca de 806 unidades.

Ninguém confia em um número sem motivo, então passe pelas barras. Reembolsos por correio em San Francisco custam cerca de 294 unidades. Maio é um mês fraco lá. Cachecóis vendem bem nessa cidade, e a cidade é forte em geral. Cada ponto combina com o que você viu antes na história, então a previsão é crível.

Agora diga quais colunas você pode mudar. Escolha a promoção, e a ferramenta compara as opções:

- reembolso por correio: cerca de 806
- display: cerca de 1.765
- cupom: cerca de 1.780

São estimativas com base em dados passados. Teste a mudança em uma campanha pequena primeiro.

Uma barra se chama **baseline** (linha de base). É o valor inicial da fórmula, não a média. Ajuste uma linha a idade e salário, e ela pode dizer que um recém-nascido ganha 23.697 dólares. Isso está muito fora dos dados e não significa nada. Pule essa barra.
