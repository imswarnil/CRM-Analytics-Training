---
title: Micrográfico de tendência com linha preditiva
nav: Tendência e projeção
description: Faça uma pequena timeline de negócios ganhos por mês, deixe só a linha e use a linha preditiva para separar o passado das datas futuras.
lang: pt
section: dashboards
number: 16
slug: how-to-build-a-trend-micro-chart
icon: chart-spline
permalink: "/pt/dashboards/how-to-build-a-trend-micro-chart/"
video: 947dd51bXE4
start: 898.3
end: 1123.9
moments:
- at: 898
  label: Gráficos pequenos no topo
- at: 924
  label: Shift afasta os outros widgets
- at: 949
  label: Agrupe por ano e mês
- at: 974
  label: Só oportunidades ganhas
- at: 989
  label: Escolha o gráfico timeline
- at: 1018
  label: Remova eixos e títulos
- at: 1042
  label: Adicione a linha preditiva
questions:
- q: A predictive line em um gráfico timeline calcula uma previsão?
  a: Não. Ela só marca a data a partir da qual os valores são desenhados como futuro. Para calcular uma previsão, use o comando timeseries em SAQL.
- q: O que entra em um micrográfico?
  a: Uma medida e a direção dela. Deixe fora eixos, legendas e linhas de grade e ligue a um dashboard com os detalhes.
snippets:
- title: Oportunidades ganhas por mês
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'IsWon' == "true";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', count() as 'count';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
links:
- title: 'Salesforce Developers: timeseries em SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
Um micrográfico é uma pequena imagem de uma direção.

1. Arraste um gráfico para o topo da página. Se o espaço estiver ocupado, segure **Shift** enquanto arrasta, e os outros widgets abrem caminho.
2. Conte as linhas e agrupe pela data de fechamento, por ano e mês.
3. Filtre pelas oportunidades ganhas.
4. Escolha o gráfico timeline. Ele trata o grupo como datas de verdade, então os meses aparecem certos.
5. Aperte Done. Depois remova os títulos dos eixos e tudo no eixo y.

**A linha preditiva** (predictive line) fica nas configurações do eixo x. Ela recebe uma data, hoje por padrão, e desenha os valores depois dela de um jeito diferente. Nada é calculado aqui. O gráfico só mostra que os pontos posteriores ainda não são definitivos, por exemplo negócios com data de fechamento no futuro.

Se você ligar e não vir mudança, a data está fora dos seus dados. No vídeo os dados são antigos, então a data é movida para trás.
