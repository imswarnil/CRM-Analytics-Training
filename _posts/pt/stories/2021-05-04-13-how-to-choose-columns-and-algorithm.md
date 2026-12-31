---
title: Escolha as colunas e o algoritmo do seu modelo
nav: Colunas e algoritmo
description: Como funciona a seleção automática de colunas em datasets largos, como revisar colunas com um especialista e quando mudar o algoritmo do modelo.
lang: pt
section: stories
number: 13
slug: how-to-choose-columns-and-algorithm
icon: list-checks
permalink: "/pt/stories/how-to-choose-columns-and-algorithm/"
video: N1Z7GYS16Ug
start: 716.4
end: 895.4
moments:
- at: 716
  label: Seleção automática ou manual
- at: 733
  label: Mais de 50 colunas
- at: 748
  label: Revise cada coluna com um especialista
- at: 775
  label: Colunas quase vazias
- at: 817
  label: Um número precisa de regressão
- at: 858
  label: Deixe os algoritmos competirem
questions:
- q: O que faz um torneio de modelos no Einstein Discovery?
  a: Treina o modelo com vários algoritmos e fica com o que se sai melhor. Demora mais que treinar com um algoritmo.
- q: Por que manter um modelo linear quando um de árvore pontua um pouco melhor?
  a: O linear é mais fácil de explicar, porque cada valor tem um efeito claro. Se o ganho é pequeno, os usuários podem confiar e usar mais o modelo simples.
- q: O que você pergunta a um especialista do negócio sobre cada coluna?
  a: O que significa, quem preenche e quando, e com que frequência fica vazia. Uma coluna preenchida só depois que o resultado é conhecido não pode ser usada.
---
A tela de configurações lista todas as colunas. Se o dataset tiver mais de 50, a escolha automática do vídeo mantém no máximo 50, e as demais ficam cinza. A lista atual de limites da Salesforce não cita um máximo, então veja o que sua tela mostra. Você mesmo pode ligar ou desligar colunas.

Não faça isso sozinho. Marque uma conversa com alguém que conhece o processo e percorra a lista. O que a coluna significa? Está sempre preenchida? Uma coluna de desconto vazia na maioria das linhas ensina muito pouco ao modelo.

Você pode ver no vídeo uma coluna extra de previsão. Ela está lá porque este dataset já foi pontuado uma vez. Você não vai tê-la, e ela nunca deve ser uma entrada.

O algoritmo também é definido aqui. O resultado é um número, então a ferramenta começa com um modelo linear, chamado GLM. Você pode escolher um baseado em árvores, como GBM, XGBoost ou random forest. Ou iniciar um torneio, que testa todos e demora mais.

Comece com o padrão. Mude só por um motivo claro.
