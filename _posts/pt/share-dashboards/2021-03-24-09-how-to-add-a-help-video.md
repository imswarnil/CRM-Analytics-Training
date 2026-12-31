---
title: Adicione um link de vídeo de ajuda a um widget
description: Use o onboarding de um widget para adicionar um link de ajuda ou um vídeo do YouTube. O usuário abre em Learn no menu. Use o endereço de incorporação.
lang: pt
section: share-dashboards
number: 9
slug: how-to-add-a-help-video
nav: Links de aprendizado
icon: graduation-cap
permalink: "/pt/share-dashboards/how-to-add-a-help-video/"
video: O3VOuWrCsIY
start: 1225.9
end: 1416.2
moments:
- at: 1225
  label: Ajuda dentro do dashboard
- at: 1263
  label: Adicione um título e um endereço
- at: 1287
  label: O que o usuário vê
- at: 1324
  label: Por que um link normal do YouTube falha
- at: 1366
  label: Copie o endereço de incorporação
questions:
- q: Os usuários perguntam sempre como um número é calculado. Como explicar dentro do dashboard?
  a: Adicione um link de aprendizado nas configurações de onboarding do widget que abre um vídeo curto ou uma página sobre o cálculo. Ele fica ao lado do número, então ninguém precisa procurar um documento.
- q: Um link do YouTube em um dashboard mostra um quadro vazio. Por quê?
  a: A página normal de vídeo não permite ser exibida dentro de outro site. Use o endereço de incorporação em Share e depois Embed.
snippets:
- title: Endereço do YouTube que funciona em um widget
  lang: text
  code: |
    Does not work: https://www.youtube.com/watch?v=VIDEO_ID
    Works:         https://www.youtube.com/embed/VIDEO_ID
---
Usuários novos muitas vezes não sabem o que um gráfico significa ou como o número é calculado. Você pode anexar a resposta ao próprio widget.

1. Edite o dashboard e selecione o widget.
2. Nas propriedades do widget, abra **Onboarding**.
3. Digite um título, por exemplo How we count open deals.
4. Cole o endereço de um vídeo ou de uma página de ajuda e salve.

No modo de visualização, o menu do widget agora tem **Learn** (aprender). Ele lista os itens de ajuda do dashboard, e um clique abre o vídeo.

Uma coisa dá errado para quase todo mundo: o endereço normal do YouTube não funciona aqui. Você precisa do endereço de incorporação. No YouTube, aperte **Share**, depois **Embed**, e copie só o endereço entre aspas depois de `src`. Não cole o bloco de código inteiro.

Faça cada vídeo curto e sobre um gráfico só. Isso evita responder à mesma pergunta muitas vezes.
