---
title: 'Faceting: como um clique filtra outros gráficos'
nav: Clique para filtrar
description: Selecione uma barra e o mapa vai para o estado dela. Veja como o faceting liga widgets, permite várias seleções e por que há linhas sem estado.
lang: pt
section: dashboards
number: 8
slug: how-one-click-filters-other-charts
icon: mouse-pointer-2
permalink: "/pt/dashboards/how-one-click-filters-other-charts/"
video: pBkGxhKw5p4
start: 1320.3
end: 1404.7
moments:
- at: 1320
  label: Teste os dois gráficos na prévia
- at: 1332
  label: Um clique dá zoom no mapa
- at: 1344
  label: Só uma seleção por vez
- at: 1379
  label: Por que alguns negócios não têm estado
questions:
- q: Um gráfico deve enviar a seleção para os outros, mas não reagir a eles. É possível?
  a: Sim. O faceting tem configurações separadas para enviar seleções e para aplicar filtros de outros widgets, então você pode desligar uma e manter a outra.
- q: Você clica em uma oportunidade e o mapa fica vazio. O dashboard está quebrado?
  a: Provavelmente não. A conta pode não ter estado de cobrança, ou a oportunidade pode não ter conta. Veja a linha em uma tabela antes de mudar o dashboard.
links:
- title: 'Trailhead: torne os widgets do dashboard interativos'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Abra a prévia e clique em uma oportunidade. O mapa dá zoom no estado da conta dela. Você não configurou isso. Widgets com consultas sobre o mesmo dataset se filtram por padrão, e isso se chama faceting.

Você controla isso nas configurações de cada consulta:

- **Faceting** decide quais outras consultas ela escuta: todas, algumas ou nenhuma.
- **Broadcasting** (transmissão) decide se as próprias seleções são enviadas às outras.
- **Selection type** (tipo de seleção) decide se o usuário pode escolher um valor ou vários. O gráfico de barras do vídeo permite um.

Alguns cliques dão um mapa vazio. É um problema de dados. A oportunidade não tem conta, ou a conta não tem estado de cobrança.

Decida o que fazer com essas lacunas na receita, por exemplo trocando o valor vazio por "Unknown". Senão um usuário vai achar isso em uma reunião e deixar de confiar na página.

O faceting funciona dentro de um dataset. Gráficos em datasets diferentes precisam de uma conexão entre eles.
