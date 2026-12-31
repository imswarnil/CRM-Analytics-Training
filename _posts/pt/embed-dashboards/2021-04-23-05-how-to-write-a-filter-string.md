---
title: Sintaxe da filter string de dashboard incorporado
description: 'Escreva à mão a filter string de um dashboard incorporado: nome do dataset, campos, operador e valor do registro, para um ou vários datasets.'
lang: pt
section: embed-dashboards
number: 5
slug: how-to-write-a-filter-string
nav: Sintaxe da filter string
icon: braces
permalink: "/pt/embed-dashboards/how-to-write-a-filter-string/"
video: keuwXKOcp1g
start: 643.4
end: 773.1
moments:
- at: 643
  label: 'Recapitulando: colocar, filtrar, repetir'
- at: 671
  label: Página de registro ou aba separada
- at: 708
  label: A sintaxe manual
- at: 727
  label: Aspas no Lightning e no Classic
- at: 750
  label: Adicione um segundo dataset
questions:
- q: Que partes uma filter string de dashboard incorporado precisa ter?
  a: O nome de API do dataset, o campo nesse dataset, um operador e o valor do registro, como $Id. Cada dataset tem a própria entrada no objeto datasets.
- q: Qual é a diferença entre um filtro e uma seleção na string?
  a: Um filtro remove todas as outras linhas, então o usuário vê só aqueles dados. Uma seleção destaca o valor em um dashboard que ainda tem todos os dados, e o usuário pode mudá-la.
snippets:
- title: Um dataset, página Lightning
  lang: text
  code: "{'datasets': {'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]}}\n"
- title: Dois datasets, página Lightning
  lang: text
  code: |
    {'datasets': {
      'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}],
      'Cases': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]
    }}
---
Primeiro a recapitulação: coloque o componente na página, escolha o dashboard e adicione um filtro para cada dataset. Você também pode dar ao dashboard uma aba própria em um app, mas aí não há registro pelo qual filtrar.

O construtor de filtros basta na maior parte das vezes. Você precisa da **filter string** quando o construtor não consegue expressar o que você quer. Ela tem quatro partes:

1. o nome de API do dataset
2. o campo nesse dataset
3. o operador
4. o valor do registro, escrito com um cifrão, como `$Id`

Para mais datasets, coloque uma vírgula depois do colchete de fechamento do primeiro e escreva o próximo do mesmo jeito, dentro das mesmas chaves.

O erro é quase sempre pequeno: um colchete faltando, um rótulo no lugar de um nome de API ou as aspas erradas. O vídeo usa aspas simples no Lightning e aspas duplas no Classic. Monte com um dataset, teste e só então adicione o próximo.
