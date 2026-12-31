---
title: Mostre o valor deste trimestre em um gráfico gauge
nav: Gauge do trimestre
description: Filtre uma consulta pelo trimestre atual com uma data relativa, mostre o total em um gauge e aprenda três formas de abrir uma consulta para editar.
lang: pt
section: dashboards
number: 9
slug: how-to-show-this-quarter-in-a-gauge
icon: gauge
permalink: "/pt/dashboards/how-to-show-this-quarter-in-a-gauge/"
video: pBkGxhKw5p4
start: 1406.0
end: 1549.1
moments:
- at: 1406
  label: Um total do trimestre atual
- at: 1435
  label: Soma do valor sem grupo
- at: 1447
  label: Opções de filtro de data
- at: 1476
  label: Escolha o trimestre atual
- at: 1489
  label: Três formas de editar uma consulta
- at: 1520
  label: Mude para um gauge
questions:
- q: Qual é a diferença entre um filtro de data absoluto e um relativo?
  a: Um filtro absoluto tem datas fixas e precisa ser mudado à mão. Um relativo, como o trimestre atual, avança junto com o calendário.
- q: Quando um gauge é melhor que um número simples?
  a: Quando há uma meta ou uma faixa para comparar. Sem isso, um widget de número diz o mesmo em menos espaço.
snippets:
- title: Valor total do trimestre atual
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current quarter".."current quarter"];
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
Os gerentes muitas vezes pedem um número primeiro: quanto há neste trimestre?

1. Adicione um widget de gráfico e abra a consulta dele. Chame de "Current quarter amount".
2. Use a soma do valor e remova o grupo, para sobrar um total só.
3. Adicione um filtro na data de fechamento e escolha **current quarter** (trimestre atual) na lista.
4. Aperte Done.

O filtro de data tem vários tipos. Períodos prontos e datas relativas andam com o calendário. Datas absolutas ficam onde estão.

Uma única barra é um jeito ruim de mostrar um total. Abra a consulta de novo, veja os gráficos sugeridos e escolha o gauge. Adicione um título e o tema escuro.

Há três caminhos de volta a uma consulta: clique duas vezes no widget, use a opção de editar dele ou ache a consulta na lista da tela.

Se o resultado vier vazio, olhe seus dados antes do filtro. Datasets de prática muitas vezes têm anos de idade e não têm nenhum negócio no trimestre atual.
