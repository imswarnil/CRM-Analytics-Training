---
title: Gráfico de valores previstos e reais em uma lente
nav: Previsto x real
description: 'Explore o dataset pontuado: liste os principais itens de uma cidade e monte um gráfico de dispersão, um ponto por registro, para ver onde erra.'
lang: pt
section: deploy-predictions
number: 16
slug: how-to-chart-predicted-and-actual
icon: chart-scatter
permalink: "/pt/deploy-predictions/how-to-chart-predicted-and-actual/"
video: rrJG90wzjqw
start: 569.3
end: 841.4
moments:
- at: 569
  label: O que dá para fazer com as notas
- at: 638
  label: 'Duas médias: real e prevista'
- at: 671
  label: Principais itens em Boston
- at: 740
  label: Agrupe por registro
- at: 780
  label: Mude para um gráfico de dispersão
- at: 824
  label: Onde os pontos se espalham
questions:
- q: Como criar um gráfico de real contra previsto no CRM Analytics?
  a: Abra o dataset pontuado em uma lente, adicione a média do valor real e do previsto, agrupe pelo ID ou nome do registro e escolha um gráfico de dispersão.
- q: Por que agrupar por registro neste gráfico e não por cidade?
  a: A média de uma cidade esconde os erros, porque valores altos demais e baixos demais se anulam. Um ponto por registro os mostra.
---
O dataset pontuado tem dois números para cada registro, a quantidade real e a prevista. Abra em uma lente.

**Uma lista para planejar.** Filtre por Boston, agrupe por item e ordene pela quantidade prevista média. Você vê o que deve vender melhor. A demonstração só tem registros antigos. Com registros planejados para agosto nos dados, essa lista ajudaria um gerente a pedir o estoque certo.

**Um gráfico para conferir.**

1. Adicione a média da quantidade real e da quantidade prevista.
2. Agrupe pelo nome do registro, para cada registro ser um ponto.
3. Mude para um gráfico de dispersão. Desligue a legenda e diminua os pontos.

Boas previsões ficam perto da diagonal, onde os dois números são iguais. Aqui os pontos se espalham em vários lugares, principalmente em quantidades grandes. Algumas vendas muito grandes têm uma previsão de só uns 500.

A página do modelo tem um gráfico parecido, mas você pode filtrar a sua versão por cidade ou mês para achar o ponto fraco.
