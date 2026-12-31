---
title: Como widgets e consultas funcionam em um dashboard
nav: Widgets e consultas
description: Widget é o que você vê, step é a consulta por trás. Siga um gráfico da tela até o dataset, passando pelo XMD, e de volta.
lang: pt
section: technical-terms
number: 4
slug: how-widgets-and-queries-work
icon: layers
permalink: "/pt/technical-terms/how-widgets-and-queries-work/"
video: gIba679YfL0
start: 323.5
end: 437.7
moments:
- at: 323
  label: O que há por trás de um gráfico
- at: 341
  label: Widget e step
- at: 374
  label: O caminho até o dataset e de volta
- at: 402
  label: O XMD escondido do dashboard
questions:
- q: Qual é a diferença entre um widget e um step?
  a: O step é a consulta que busca os dados. O widget é o gráfico, a tabela ou o filtro que mostra o resultado, e vários widgets podem usar um step.
- q: Você copia o JSON de um dashboard para outro e a formatação condicional some. Por quê?
  a: A formatação condicional fica no XMD do dashboard, um arquivo separado, não no JSON do dashboard. Copie esse arquivo também, pela REST API.
---
Cada gráfico de um dashboard são duas coisas. O **widget** é a imagem. O **step** é a consulta que o alimenta. Hoje as telas dizem "query" (consulta) onde antes diziam "step", mas o JSON ainda usa "steps", então você vai encontrar as duas palavras.

Isto é o que acontece quando um dashboard abre:

1. O step envia a consulta ao dataset.
2. O dataset devolve as linhas que o usuário tem permissão de ver.
3. O XMD do dataset adiciona rótulos, formatos de número e cores.
4. O widget desenha o resultado.

Um dashboard pode usar muitos datasets, e cada um traz o próprio XMD. Por isso um rótulo que você muda no dataset muda em todos os dashboards que o usam.

Um detalhe surpreende as pessoas. A formatação condicional, como vermelho abaixo da meta, não está no JSON do dashboard. Ela fica em um segundo arquivo, o XMD do dashboard, que você acessa pela API e não pela tela. Lembre disso ao copiar ou mover um dashboard à mão.
