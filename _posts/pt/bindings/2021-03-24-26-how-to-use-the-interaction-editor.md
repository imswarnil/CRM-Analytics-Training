---
title: Crie um binding no editor avançado
description: 'Deixe o editor avançado escrever o binding: escolha a consulta de origem, os dados e o formato e confira o resultado antes de copiar para o gráfico.'
lang: pt
section: bindings
number: 26
slug: how-to-use-the-interaction-editor
nav: Editor de binding
icon: sliders-horizontal
permalink: "/pt/bindings/how-to-use-the-interaction-editor/"
video: "-PB3oVmmQy8"
start: 668.0
end: 999.8
moments:
- at: 668
  label: Abra o editor avançado
- at: 738
  label: O que queremos substituir
- at: 766
  label: Escolha a consulta de origem
- at: 822
  label: Escolha os dados
- at: 865
  label: Column serve a um agrupamento
- at: 959
  label: Selection e asObject
questions:
- q: O que o editor avançado acrescenta em relação ao JSON do dashboard?
  a: Ele mostra só o widget selecionado e a consulta dele. Também monta o binding a partir das suas escolhas e mostra o valor devolvido, então você vê um erro antes de salvar.
- q: Por que é útil olhar o result antes de mudar para selection?
  a: O result mostra todos os valores que a origem pode dar, então você confere a coluna e o formato. Depois muda para selection no binding real.
snippets:
- title: O binding que o editor escreve para grupos
  lang: js
  code: '{{column(Static_1.selection, ["group_by"]).asObject()}}

    '
links:
- title: Funções de serialização de dados
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-serialization.html
---
Você não precisa mais procurar no arquivo inteiro do dashboard. Selecione o gráfico e abra o **Advanced Editor** (editor avançado). Ele mostra duas partes pequenas, o widget e a consulta, e pode montar o binding para você.

1. Escolha **Create Interaction**.
2. Escolha a consulta de origem. A prévia mostra as linhas, então você confere se é a certa.
3. Escolha o tipo de dado: cell, column ou row. Para um agrupamento, pegue column, porque a propriedade é uma lista.
4. Escolha o campo, aqui `group_by`.
5. Defina a origem como selection, já que o usuário vai clicar.
6. Defina o formato como object.

A cada passo você vê o binding e o valor que ele devolve. Comece com result para ver o que a consulta oferece e mude para selection no fim.

A prévia existe para ajudar, não para decidir. No vídeo ela não mostra as aspas duplas de uma string, então compare a sintaxe com a propriedade que você está substituindo.
