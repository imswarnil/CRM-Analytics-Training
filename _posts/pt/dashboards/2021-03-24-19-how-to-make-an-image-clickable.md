---
title: Faça uma imagem clicável em um dashboard
nav: Imagem clicável
description: Um link invisível sobre uma imagem funciona como botão. Monte com o fundo de um contêiner e teste se a seleção chega ao destino.
lang: pt
section: dashboards
number: 19
slug: how-to-make-an-image-clickable
icon: image-play
permalink: "/pt/dashboards/how-to-make-an-image-clickable/"
video: 947dd51bXE4
start: 1417.9
end: 1584.2
moments:
- at: 1417
  label: Uma imagem que funciona como link
- at: 1430
  label: Coloque a imagem em um contêiner
- at: 1442
  label: Ponha um link por cima
- at: 1468
  label: Deixe o link invisível
- at: 1496
  label: Teste na prévia
- at: 1549
  label: Confira se o filtro chega
- at: 1562
  label: Volte à visão inicial
questions:
- q: Por que colocar a imagem em um contêiner e não em um widget de imagem?
  a: Widgets normalmente não podem se sobrepor na tela. Um contêiner pode ter uma imagem de fundo e ainda ter outro widget, aqui o link, dentro dele.
- q: Um widget de link não abre nada. O que você confere primeiro?
  a: Se um dashboard de destino está realmente selecionado. O tipo pode estar como saved dashboard enquanto o dashboard ainda está vazio.
- q: Como o usuário limpa todas as seleções de uma vez?
  a: Com o botão Return to Initial View. Ele volta seleções e filtros ao estado em que o dashboard foi salvo.
links:
- title: 'Trailhead: torne os widgets do dashboard interativos'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Você quer um logo que abra outro dashboard. O truque é uma imagem com um link invisível por cima.

1. Adicione um contêiner e defina a figura como imagem de fundo. Faça ela se ajustar à altura.
2. Coloque um widget de link dentro do contêiner e deixe do tamanho da figura.
3. Escolha o dashboard de destino no link.
4. Defina a cor de fundo do link como personalizada e leve a transparência até o fim.
5. Faça o mesmo com a cor do texto.

Na prévia você vê só a figura, mas um clique abre o dashboard.

Teste cada link. No vídeo um não faz nada no começo, porque nenhum dashboard foi selecionado como destino. Depois de corrigido, a oportunidade escolhida continua selecionada no segundo dashboard.

Para limpar seus cliques e começar de novo, use **Return to Initial View** (voltar à visão inicial).

Um link invisível tem uma fraqueza: ninguém sabe que ele está lá. Use onde as pessoas esperam um clique, como um logo ou um ícone.
