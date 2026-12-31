---
title: Cores em gradiente em gráfico de barras com formatação condicional
nav: Barras em gradiente
description: Crie um gráfico de valor por setor, combine com um dashboard escuro, remova a legenda e pinte as barras do claro ao forte com um gradiente.
lang: pt
section: dashboards
number: 13
slug: how-to-color-bars-with-a-gradient
icon: palette
permalink: "/pt/dashboards/how-to-color-bars-with-a-gradient/"
video: 947dd51bXE4
start: 565.5
end: 668.0
moments:
- at: 565
  label: Valor por setor
- at: 592
  label: Adicione o gráfico e a consulta
- at: 626
  label: Tema escuro e sem legenda
- at: 646
  label: Pinte as barras com um gradiente
questions:
- q: Quando você usa um gradiente e quando usa bins?
  a: Um gradiente mostra mais ou menos de um valor sem julgar. Bins são para limites fixos, como abaixo da meta e na meta.
- q: Como você adiciona um gráfico sem criar a consulta antes?
  a: Arraste um widget de gráfico para a tela e clique no botão de gráfico no meio dele. Você monta a consulta ali, e ela fica ligada ao widget.
---
Um gradiente pinta cada barra de acordo com o valor. Quanto maior o valor, mais forte a cor. Você não define nenhum limite.

1. Arraste um widget de gráfico para a tela e clique no botão de gráfico no meio dele.
2. Agrupe por setor e pegue a soma do valor. Ordene as barras e escolha Done.
3. Dê um título ao widget, como "Amount by Industry".
4. Escolha um tema escuro e um fundo escuro, para o gráfico combinar com um dashboard escuro.
5. Esconda a legenda. O título já diz o que as barras mostram.
6. Abra **Conditional Formatting**, aplique à soma do valor e escolha gradiente, não bins.
7. Salve e confira na prévia.

Um gradiente só diz mais ou menos. Ele não diz bom ou ruim. Se houver uma meta, use bins com rótulos.
