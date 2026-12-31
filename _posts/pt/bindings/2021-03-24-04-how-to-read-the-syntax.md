---
title: 'Sintaxe de binding: como ler'
description: 'Leia um binding do CRM Analytics de dentro para fora: consulta de origem, selection ou result, linha, coluna, valor padrão e formato de saída.'
lang: pt
section: bindings
number: 4
slug: how-to-read-the-syntax
nav: Ler um binding
icon: scan-eye
permalink: "/pt/bindings/how-to-read-the-syntax/"
video: vVw8j_tw7KQ
start: 989.7
end: 1258.2
moments:
- at: 989
  label: Siga o valor e o formato
- at: 1039
  label: Duas chaves marcam um binding
- at: 1059
  label: cell, column ou row
- at: 1128
  label: Selection ou result
- at: 1194
  label: Um padrão para seleções vazias
- at: 1218
  label: Ou torne a seleção obrigatória
questions:
- q: Qual é a diferença entre um binding de selection e um de result?
  a: O de selection usa o que o usuário clicou em uma consulta. O de result usa as linhas que a consulta devolveu, então não precisa de clique.
- q: O que significa o 0 em cell(Stage_1.selection, 0, "StageName")?
  a: É o índice da linha, e a contagem começa em zero. Pega a primeira linha selecionada.
- q: Como impedir que um binding falhe quando nada está selecionado?
  a: Dê um padrão com coalesce ou defina a consulta de origem como seleção única (obrigatória), para sempre haver um valor.
snippets:
- title: Um valor, com um padrão
  lang: js
  code: '{{coalesce(cell(Stage_1.selection, 0, "StageName"), "All stages").asString()}}

    '
- title: O mesmo lugar, selection ou result
  lang: text
  code: |
    Stage_1.selection   what the user clicked
    Stage_1.result      every row the query returned
links:
- title: Sintaxe de interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-syntax-wave-designer.html
---
Um binding fica entre dois pares de chaves. Parece difícil até você ler de dentro para fora.

1. **Qual consulta?** O primeiro nome é o ID da consulta de origem, não o rótulo.
2. **Selection ou result?** Com `.selection` ele espera um clique. Com `.result` pega o que a consulta devolve, mesmo que ela não esteja em nenhum widget.
3. **Quanto?** `cell` dá um valor, `column` dá os valores de um campo, `row` dá linhas inteiras.
4. **Qual?** O número é a linha, contada a partir de zero. Depois vem o nome do campo.
5. **E se estiver vazio?** `coalesce` dá um valor para usar no lugar.
6. **Em que formato?** A última parte, como `asString()`, molda a saída para o lugar onde vai entrar.

A maioria dos erros está nos pontos 1 e 6: um rótulo usado como ID ou o formato errado.

Para evitar valores vazios sem código extra, faça da consulta de origem uma seleção única obrigatória.
