---
title: 'Gráfico de resíduos: quando um modelo vira dois'
nav: Um ou dois modelos?
description: Desenhe o real contra o previsto. Pontos perto da diagonal são bons. Se os valores grandes se espalham, dois modelos na mesma previsão podem ir melhor.
lang: pt
section: stories
number: 17
slug: when-one-model-should-become-two
icon: chart-scatter
permalink: "/pt/stories/when-one-model-should-become-two/"
video: N1Z7GYS16Ug
start: 1714.3
end: 1852.2
moments:
- at: 1714
  label: Um gráfico de resíduos útil
- at: 1731
  label: Pontos perto da diagonal
- at: 1752
  label: Valores grandes se espalham
- at: 1781
  label: Um modelo abaixo de 1.000, um acima
- at: 1795
  label: Os dois na mesma previsão
questions:
- q: O que significa quando os pontos de um gráfico real contra previsto abrem como um leque?
  a: Os erros crescem com o tamanho do valor. Pode ser aceitável se o erro em porcentagem se mantém. Se não, divida os dados ou adicione colunas que expliquem os casos grandes.
- q: Quais campos servem para dividir uma previsão em segmentos?
  a: Campos cujo valor é conhecido quando o registro é pontuado, como região, linha de produto ou record type. Um campo preenchido só no final não pode mandar um registro novo ao modelo certo.
---
Coloque o valor real em um eixo e a previsão no outro. Se o modelo fosse perfeito, todos os pontos ficariam em uma linha diagonal. Na prática, você quer uma nuvem estreita em volta dela.

No exemplo, os pontos das vendas pequenas ficam juntos. Nas vendas grandes, eles se espalham muito. Então um modelo precisa descrever duas situações diferentes e vai bem em só uma.

Uma resposta possível é dividir os dados:

1. Treine um modelo nas vendas menores, por exemplo abaixo de 1.000 peças.
2. Treine outro nas maiores.
3. Implante os dois na mesma previsão, cada um com seu filtro.

O Salesforce então escolhe o modelo certo para cada registro, e os usuários não percebem nada.

Cuidado com o filtro. O vídeo divide pela quantidade diária para manter a ideia simples, mas em uma venda planejada você ainda não conhece esse número. Em um projeto real, use algo que você sabe antes, como o tamanho ou o tipo da loja.
