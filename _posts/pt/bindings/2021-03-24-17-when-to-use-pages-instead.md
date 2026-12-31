---
title: Troque um binding por duas páginas de dashboard
description: 'Tenha o efeito de um agrupamento dinâmico sem JSON: duas páginas, um texto que parece selecionado e um link para a outra. Até o tipo de gráfico muda.'
lang: pt
section: bindings
number: 17
slug: when-to-use-pages-instead
nav: Usar páginas
icon: files
permalink: "/pt/bindings/when-to-use-pages-instead/"
video: gGfPFYeHgh8
start: 845.9
end: 1085.3
moments:
- at: 845
  label: Por que páginas podem ser mais fáceis
- at: 880
  label: Monte a primeira página
- at: 940
  label: Adicione o primeiro gráfico
- at: 975
  label: Monte a segunda página
- at: 1033
  label: Ligue as páginas e teste
- at: 1058
  label: Páginas ou binding?
questions:
- q: Cite uma coisa que páginas fazem e um binding de grupo não faz por você.
  a: Cada página pode ter o próprio tipo de gráfico e layout. Com o binding, você muda os campos de um gráfico.
- q: Quando um binding ainda é melhor que páginas?
  a: Quando há muitas combinações de agrupamento e medida. Você teria de criar e manter uma página para cada uma.
---
Duas páginas podem parecer um toggle, e ninguém precisa editar JSON.

1. Na primeira página, adicione um texto "Type" com fundo cinza, para parecer selecionado.
2. Ao lado, adicione um widget de link com o texto "Industry".
3. Adicione um gráfico agrupado por tipo de conta.
4. Crie a segunda página ao contrário: "Industry" é o texto, "Type" é o link, e o gráfico é agrupado por setor.
5. Ligue cada widget de link à outra página.

Quando as pessoas clicam, a página muda e parece uma troca. Como cada página tem o próprio gráfico, um pode ser uma rosca e o outro um gráfico de barras.

O preço é trabalho dobrado. Se mudar uma cor ou um título, mude nas duas páginas.

Para duas ou três visões, use páginas. Para muitas combinações de agrupamento e medida, o binding é mais fácil de manter, mesmo que demore mais para criar.
