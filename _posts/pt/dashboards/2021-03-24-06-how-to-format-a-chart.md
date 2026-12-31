---
title: 'Formate um gráfico: tema, títulos e linha de referência'
nav: Tema e linha de meta
description: 'Deixe um gráfico de barras fácil de ler: combine tema e fundo, tire títulos e legendas desnecessários e adicione uma linha vermelha para a meta.'
lang: pt
section: dashboards
number: 6
slug: how-to-format-a-chart
icon: paintbrush
permalink: "/pt/dashboards/how-to-format-a-chart/"
video: pBkGxhKw5p4
start: 1006.3
end: 1150.2
moments:
- at: 1006
  label: Dê um título ao gráfico
- at: 1025
  label: Remova o título do eixo e a legenda
- at: 1053
  label: Tema e fundo andam juntos
- at: 1097
  label: Adicione uma linha de referência
- at: 1129
  label: Renomeie a medida no eixo
questions:
- q: Como você mostra uma meta de vendas em um gráfico de barras?
  a: Adicione uma linha de referência no eixo da medida, com um valor, um rótulo e uma cor. Um binding pode fazer o valor mudar com uma seleção.
- q: Você colocou um fundo escuro e os rótulos sumiram. O que aconteceu?
  a: O gráfico ainda usa um tema claro, então o texto é escuro. Escolha o tema escuro ou um fundo claro.
links:
- title: 'Trailhead: torne os widgets do dashboard interativos'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Um gráfico novo mostra mais do que as pessoas precisam. Limpe nas propriedades do widget.

- **Título.** Escreva o que o gráfico mostra, por exemplo "Amount by opportunity".
- **Título do eixo Y.** Esconda quando o título do gráfico já diz isso.
- **Legenda.** Esconda quando há só uma medida.
- **Rótulo da medida.** Troque "Sum of Amount" no eixo por uma palavra que seus usuários dizem, como "Opportunity amount".

**Tema e fundo** são duas configurações que andam juntas. O fundo é a cor atrás do widget. O tema define a cor do texto e das barras. Se você deixar o fundo escuro e mantiver um tema claro, os rótulos ficam quase impossíveis de ler. Mude os dois.

**Uma linha de referência** transforma uma lista de barras em uma resposta. Nas configurações do eixo x, adicione uma em 5 milhões, chame de "Goal" e pinte de vermelho. Todos veem na hora quais negócios passam dela.

Lembre que a linha é um número fixo. Quando a meta mudar, alguém precisa atualizar.
