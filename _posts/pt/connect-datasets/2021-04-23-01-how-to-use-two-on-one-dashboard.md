---
title: Use dois datasets em um mesmo dashboard
description: Adicione um gráfico de outro dataset a um dashboard e veja por que ele não reage aos cliques nos outros gráficos. Datasets diferentes não filtram um ao outro.
lang: pt
section: connect-datasets
number: 1
slug: how-to-use-two-on-one-dashboard
nav: Um segundo dataset
icon: database
permalink: "/pt/connect-datasets/how-to-use-two-on-one-dashboard/"
video: ohWr_sTvH3c
start: 4.3
end: 231.0
moments:
- at: 4
  label: Um dataset é o ideal, dois acontecem
- at: 28
  label: Campos em comum tornam isso possível
- at: 54
  label: 'Um pedido novo: família de produtos'
- at: 96
  label: Adicione um gráfico de outro dataset
- at: 164
  label: Dois datasets em um dashboard
- at: 193
  label: Por que o gráfico novo não muda
questions:
- q: O que é faceting em um dashboard do CRM Analytics?
  a: Um clique em um gráfico filtra os outros. Isso funciona sozinho apenas entre consultas sobre o mesmo dataset.
- q: Os usuários pedem um campo que seu dataset não tem. Quais são as opções?
  a: Adicione ao dataset na receita, se ele tiver a mesma granularidade. Se for mais detalhado, como os produtos de uma oportunidade, adicione um gráfico de um segundo dataset e conecte os dois.
---
Um dataset por dashboard é o design mais simples, mas os pedidos mudam. Aqui os usuários gostam do dashboard de oportunidades e pedem para ver também a **família de produtos**. O dataset de oportunidades não tem esse campo, porque uma oportunidade pode ter muitos produtos.

Você poderia reconstruir os dados. Se já existe um dataset de produtos das oportunidades, é mais rápido usar:

1. Edite o dashboard e arraste um gráfico.
2. Se o assistente abrir no dataset atual, volte e escolha o outro.
3. Dê um nome à consulta, adicione uma medida e agrupe por família de produtos.
4. Coloque na tela.

Agora teste. Clique em um setor (industry) e todos os gráficos mudam, menos o novo. Nada está quebrado: o CRM Analytics só filtra gráficos juntos quando eles usam o mesmo dataset.

Dá para conectá-los, mas só se os dois datasets tiverem os mesmos campos. Então planeje antes. Ao criar o dataset de produtos, traga também os campos de conta e de oportunidade.
