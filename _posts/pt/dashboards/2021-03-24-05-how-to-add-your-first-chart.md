---
title: Crie uma consulta e coloque em um widget de gráfico
nav: Consulta e gráfico
description: 'Monte um gráfico do jeito lento uma vez: crie a consulta, dê um nome, ordene e solte em um widget de gráfico. Mostra como os dois se ligam.'
lang: pt
section: dashboards
number: 5
slug: how-to-add-your-first-chart
icon: chart-bar
permalink: "/pt/dashboards/how-to-add-your-first-chart/"
video: pBkGxhKw5p4
start: 832.3
end: 1006.5
moments:
- at: 832
  label: Por que fazer do jeito lento uma vez
- at: 858
  label: Crie e nomeie a consulta
- at: 890
  label: Medida, grupo e ordenação
- at: 929
  label: Arraste um widget de gráfico
- at: 942
  label: Solte a consulta no widget
- at: 981
  label: Como ele reage a outros widgets
questions:
- q: Dois gráficos precisam mostrar os mesmos números em formas diferentes. Você cria duas consultas?
  a: Não. Crie uma consulta e use nos dois widgets. Há menos para carregar e um só lugar para mudar.
- q: Por que você deve dar nome a cada consulta?
  a: Um dashboard de verdade tem dezenas delas. Um nome claro diz o que a consulta faz quando você edita, liga ou escreve um binding.
snippets:
- title: Valor por oportunidade, do maior para o menor
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
---
Há um jeito mais rápido de adicionar um gráfico, mas faça em duas partes uma vez. Depois disso você vai entender melhor todos os dashboards.

**A consulta**

1. Clique na tela e crie uma consulta no seu dataset.
2. Dê um nome que diga o que ela faz, como "Amount by opportunity".
3. Escolha a soma do valor como medida e o nome da oportunidade como grupo.
4. Ordene do maior para o menor e aperte Done.

**O widget**

1. Arraste um widget de gráfico para a tela. Ele está vazio.
2. Arraste a consulta para o widget. As barras aparecem.

Agora selecione o widget e olhe as configurações da consulta dele. Elas decidem três coisas: se os filtros globais valem para ele, se ele troca seleções com outros widgets e se o usuário pode selecionar uma barra ou várias.

Quando um gráfico não reage como você espera, confira essas primeiro.
