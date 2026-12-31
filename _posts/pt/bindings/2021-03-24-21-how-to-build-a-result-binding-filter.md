---
title: Crie um filtro com binding de result passo a passo
description: Crie a consulta escondida, adicione um filtro ao gráfico como molde e troque os valores por um binding no result da consulta escondida.
lang: pt
section: bindings
number: 21
slug: how-to-build-a-result-binding-filter
nav: Adicionar o filtro
icon: list-tree
permalink: "/pt/bindings/how-to-build-a-result-binding-filter/"
video: _PUHjhqmH9I
start: 189.6
end: 495.4
moments:
- at: 189
  label: Crie a consulta escondida
- at: 225
  label: Veja que um clique ainda não faz nada
- at: 266
  label: Adicione um filtro como molde
- at: 311
  label: Copie o filtro e remova-o
- at: 358
  label: Cole na consulta certa
- at: 399
  label: Escreva o binding
questions:
- q: Em um filtro com binding de result, qual nome de campo vem primeiro?
  a: O campo da consulta que você está filtrando. O campo dentro da função column é da consulta escondida, e os dois nomes podem ser diferentes.
- q: Por que adicionar um filtro normal antes de escrever o binding?
  a: O designer escreve o JSON certo para você. Depois você só troca os valores e mantém os colchetes e o operador.
snippets:
- title: O filtro no gráfico de oportunidades
  lang: json
  code: |
    "filters": [
      [
        "Name",
        "{{column(Result_Step_1.result, [\"Opportunity.Name\"]).asObject()}}",
        "in"
      ]
    ]
---
É fácil errar o JSON de um filtro, então deixe o designer escrever a primeira versão.

1. Crie uma consulta no dataset de produtos, agrupada pelo nome da oportunidade. Chame de algo como `Result_Step` e deixe fora da página.
2. Abra o gráfico de destino, adicione um filtro no nome da oportunidade e escolha qualquer valor.
3. Abra o JSON e copie a parte `filters` dessa consulta.
4. Cancele, para o filtro de teste não ser salvo.
5. Abra o JSON de novo, ache a consulta de destino e cole o filtro nela.
6. Troque a lista de valores pelo binding.

Olhe os dois nomes de campo. No dataset de oportunidades o campo é `Name`. No dataset de produtos a mesma informação é `Opportunity.Name`. O primeiro é o campo que você filtra, e o segundo é de onde vêm os valores.

O ID do registro da oportunidade seria um campo mais seguro que o nome, se você o tiver, porque duas oportunidades podem ter o mesmo nome.
