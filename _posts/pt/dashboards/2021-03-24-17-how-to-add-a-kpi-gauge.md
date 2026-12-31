---
title: Adicione um widget de número e um KPI polar gauge
nav: Número e polar gauge
description: Complete a linha de KPIs com um polar gauge e um widget de número. Encurte números longos e pinte o texto de vermelho abaixo de um limite.
lang: pt
section: dashboards
number: 17
slug: how-to-add-a-kpi-gauge
icon: hash
permalink: "/pt/dashboards/how-to-add-a-kpi-gauge/"
video: 947dd51bXE4
start: 1125.3
end: 1244.0
moments:
- at: 1125
  label: Adicione um polar gauge
- at: 1157
  label: Adicione um widget de número
- at: 1181
  label: Soma do valor externo
- at: 1193
  label: Título e número curto
- at: 1206
  label: Pinte o número com uma regra
questions:
- q: Um widget de número mostra 1.2M, mas finanças precisa do valor exato. O que fazer?
  a: Desligue o formato abreviado ou diga para passar o mouse sobre o número no modo de visualização, o que mostra o valor exato.
- q: Quantos KPIs você coloca no topo de um dashboard?
  a: Só os que levam a uma decisão, normalmente de três a cinco. Mais que isso e ninguém lê nenhum.
links:
- title: 'Trailhead: crie dashboards poderosos rapidamente'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_build_powerful_dashboards_quickly
---
Mais dois indicadores vão ao lado da tendência.

**Polar gauge**

1. Arraste um gráfico, deixe pequeno e abra a consulta dele.
2. Mantenha a contagem de linhas sem grupo.
3. Escolha o polar gauge nos gráficos sugeridos.

**Número**

1. Arraste um widget de número e clique no centro para criar a consulta.
2. Use a soma do valor faturado externo, uma medida que veio de um CSV e não do Salesforce. Deixe sem grupo.
3. Escreva um título curto e ligue o formato de número abreviado, para um valor longo virar algo como 1.2M.
4. Na formatação condicional, adicione uma regra: se o valor estiver abaixo de um bilhão, deixe o texto vermelho.

Uma regra pode colorir o fundo ou o texto. O texto é mais discreto, e em uma página escura normalmente basta.

Conte os zeros quando digitar o limite. Um bilhão tem nove, e um limite dez vezes menor deixa tudo com cara de bom.
