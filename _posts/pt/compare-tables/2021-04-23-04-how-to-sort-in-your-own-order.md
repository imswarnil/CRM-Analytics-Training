---
title: Ordene pela ordem dos estágios com case
description: Dê um número a cada estágio de vendas com um case em uma compare table, ordene por essa coluna e esconda, para o gráfico seguir seu processo de vendas.
lang: pt
section: compare-tables
number: 4
slug: how-to-sort-in-your-own-order
nav: Ordem personalizada
icon: arrow-down-narrow-wide
permalink: "/pt/compare-tables/how-to-sort-in-your-own-order/"
video: N9PnO2TVC1o
start: 500.7
end: 858.1
moments:
- at: 500
  label: O problema com a ordem dos estágios
- at: 531
  label: Agrupe por estágio e clone a contagem
- at: 595
  label: Como se escreve um case
- at: 634
  label: Dê um número a cada estágio
- at: 702
  label: Aspas para campos e valores
- at: 727
  label: Ordene pela coluna nova e esconda
- at: 789
  label: Receita, SAQL ou compare table?
questions:
- q: Como você ordena um gráfico por estágio de vendas, e não por nome ou valor?
  a: Crie uma coluna numérica de ordem, com um case em uma compare table ou na receita. Ordene por ela e depois esconda.
- q: Quando a ordem de classificação deve ser criada na receita?
  a: Quando mais de um dashboard precisa dela. Você mantém a lista em um só lugar, e um estágio novo é adicionado uma vez. A compare table serve para um único gráfico.
- q: Em SAQL, qual é a diferença entre aspas simples e duplas?
  a: Aspas simples vão em nomes de campos e aspas duplas em valores de texto. Números não têm aspas.
snippets:
- title: Coluna de ordem escondida
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then 1
      when 'StageName' == "Perception Analysis" then 2
      when 'StageName' == "Closed Won" then 3
      when 'StageName' == "Closed Lost" then 4
      else 5
    end
---
Um gráfico pode ordenar pela medida ou pelo alfabeto. Estágios de vendas não precisam de nenhum dos dois: eles devem seguir o processo de vendas. Se a ordem não foi preparada na receita, uma coluna escondida em uma compare table resolve.

1. Crie uma consulta agrupada por estágio, com a contagem de linhas.
2. Remova qualquer ordenação, mude para **Compare Table** e clone a contagem.
3. Edite o clone e dê o nome Hidden Order.
4. Escreva um `case` que dê um número a cada estágio.
5. Aplique e depois ordene essa coluna de forma crescente.
6. Esconda a coluna e volte para o gráfico de barras. A ordem permanece.

Coloque nomes de campos entre aspas simples e valores de texto entre aspas duplas. Todo `case` termina com `end`.

Um estágio que você esquecer cai no `else`, então todos os estágios esquecidos recebem o mesmo número e aparecem sem ordem clara. Se vários dashboards precisam dessa ordem, crie na receita.
