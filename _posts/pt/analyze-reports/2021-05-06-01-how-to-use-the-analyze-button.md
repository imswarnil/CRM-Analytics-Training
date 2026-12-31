---
title: 'Einstein Discovery em relatórios: como usar o botão Analyze'
nav: Analisar um relatório
description: Clique em Analyze num relatório do Salesforce para ver quais valores aparecem mais ou menos que o esperado. Depois busque e filtre os insights.
lang: pt
section: analyze-reports
number: 1
slug: how-to-use-the-analyze-button
icon: scan-search
permalink: "/pt/analyze-reports/how-to-use-the-analyze-button/"
video: TAsGCH0nJYM
start: 4.6
end: 124.7
moments:
- at: 4
  label: Como se chamava antes
- at: 28
  label: O botão Analyze
- at: 42
  label: A análise de ocorrência
- at: 79
  label: Procure um valor
- at: 106
  label: Mostre só os insights negativos
questions:
- q: Do que você precisa antes de o botão Analyze funcionar em um relatório?
  a: Uma licença CRM Analytics Plus, a permissão "Can Run Einstein Discovery for Reports" e um relatório tabular ou de resumo com pelo menos 2 colunas e 50 linhas.
- q: Você precisa de um dataset para usar o Einstein Discovery for Reports?
  a: Não. Ele trabalha com as linhas do próprio relatório, então você não precisa sincronizar dados nem criar uma receita antes.
- q: Quais são os limites de tamanho de um relatório que você analisa?
  a: Até 50 colunas e 500.000 linhas. Deixe de fora colunas de ID e colunas com mais de 100 valores diferentes.
links:
- title: 'Trailhead: descubra novos insights em relatórios'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
Você não precisa de um dataset para obter insights. O Einstein Discovery for Reports, que já se chamou Einstein Data Insights, funciona em um relatório normal do Salesforce.

1. Abra o relatório e clique em **Analyze** (analisar).
2. Na primeira vez, ele inicia sozinho uma análise de ocorrência.
3. Leia os insights no painel.

Uma análise de ocorrência conta linhas. Ela diz quais valores aparecem mais ou menos vezes do que você esperaria. No exemplo, acessórios para carro é o grupo de suprimentos mais comum. Ele também é mais comum entre os negócios ganhos e na região Mid-Atlantic.

Para achar o que você precisa, digite uma coluna ou um valor na caixa de busca, ou use o filtro de insights positivos e negativos. Nessa análise, negativo não quer dizer ruim. Quer dizer que o valor aparece menos vezes que os outros.

Se o botão não aparecer, confira primeiro a licença e a permissão. Depois confira o tipo de relatório: precisa ser tabular ou de resumo, com pelo menos 50 linhas.
