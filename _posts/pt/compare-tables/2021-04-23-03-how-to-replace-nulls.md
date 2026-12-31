---
title: Substitua nulos e faça um gráfico da compare table
description: Envolva a fórmula da compare table em coalesce para mostrar 0 no lugar do traço e transforme a tabela em um gráfico combinado com dois eixos no dashboard.
lang: pt
section: compare-tables
number: 3
slug: how-to-replace-nulls
nav: Nulos e gráfico
icon: chart-column-big
permalink: "/pt/compare-tables/how-to-replace-nulls/"
video: N9PnO2TVC1o
start: 311.1
end: 497.9
moments:
- at: 311
  label: Veja a fórmula por trás da coluna
- at: 337
  label: Troque o traço por um zero
- at: 387
  label: Transforme a tabela em gráfico combinado
- at: 423
  label: Coloque no dashboard
- at: 452
  label: Cores, legenda e dois eixos
questions:
- q: O que o coalesce faz em SAQL?
  a: Ele devolve o primeiro valor da lista que não é nulo. Por exemplo, coalesce(sum(Amount), 0) dá 0 quando um grupo não tem valor.
- q: Quando é errado substituir nulo por zero?
  a: Quando nulo significa desconhecido ou impossível. Um primeiro mês com 0% de variação parece que nada mudou, mas simplesmente não havia com o que comparar.
snippets:
- title: Fórmula de compare table com zero no lugar de nulo
  lang: text
  code: 'coalesce((A - B) / B, 0)

    '
---
Quando você escolhe uma função pronta, a compare table escreve a fórmula para você. Abra a coluna de novo e dá para ler e mudar.

O primeiro mês mostra um traço, que significa nulo. Para mostrar um zero, coloque a fórmula inteira dentro de `coalesce( ... , 0)`. Ele devolve o primeiro valor que não é nulo. Você pode adicionar `round` do mesmo jeito. Confira os parênteses se a fórmula der erro.

Você não fica preso a uma tabela. Volte para os gráficos e escolha um **combo chart** (gráfico combinado), com o valor em colunas e a variação em linha.

1. Aperte **Done** para salvar a consulta.
2. Arraste a consulta para a tela. Ela vira um gráfico combinado sozinha.
3. Defina o fundo, mova a legenda para o topo e esconda o cabeçalho.
4. Nas configurações do gráfico, teste a opção **dual axis** (eixo duplo).

Aqui os dois eixos importam. Um valor em milhões e uma porcentagem pequena não podem dividir a mesma escala, porque a linha ficaria achatada no fundo.
