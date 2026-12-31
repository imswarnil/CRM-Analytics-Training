---
title: 'Colunas em linhas: prepare a consulta'
description: Ano passado e este ano estão em duas colunas, então não dá para agrupar por ano. Monte as duas em uma compare table e obtenha um SAQL limpo.
lang: pt
section: saql
number: 3
slug: how-to-prepare-columns-for-rows
nav: Dois anos, duas colunas
icon: columns-2
permalink: "/pt/saql/how-to-prepare-columns-for-rows/"
video: jBpda8PQX58
start: 337.1
end: 671.4
moments:
- at: 337
  label: Duas medidas, nenhum campo de ano
- at: 404
  label: O formato que queremos
- at: 431
  label: Um exemplo em planilha
- at: 537
  label: Comece a consulta em uma compare table
- at: 591
  label: Filtros e uma coluna clonada
- at: 639
  label: Dê nome às colunas
questions:
- q: Por que transformar colunas em linhas em uma consulta?
  a: Quando cada período é uma coluna própria, não há campo para o período. Você não pode agrupar, colorir nem filtrar por ele até os períodos virarem valores em uma coluna.
- q: Por que dar nomes claros às colunas da compare table antes de abrir o SAQL?
  a: Os nomes viram os apelidos na consulta. Last_Year é muito mais fácil de acompanhar que A ou B quando você edita o texto.
snippets:
- title: Os dois formatos
  lang: text
  code: |
    now:   Type       2018   2019
           Customer   5000   10000

    goal:  Type       Year   Amount
           Customer   2018   5000
           Customer   2019   10000
---
Uma compare table pode mostrar o ano passado e este ano lado a lado. Mas são duas medidas separadas, e nada na tabela diz "ano". Você não consegue colocar o ano em um eixo.

O objetivo é outro formato: uma coluna para o ano, uma para o valor e uma linha para cada ano. Em planilhas isso se chama transpor ou despivotar (unpivot).

Primeiro deixe a compare table escrever a base:

1. Crie uma consulta com a soma do valor e sem agrupamento.
2. Mude para uma compare table.
3. Adicione filtros de coluna: tipo de conta, tipo de oportunidade e data de fechamento no ano anterior.
4. Clone a coluna e mude só o filtro de data para o ano atual.
5. Renomeie as colunas para ano passado e ano atual.

Renomeie antes de abrir o SAQL. Os nomes entram na consulta, e você vai precisar deles nos próximos passos. Com letras como A e B, é fácil usar a errada.
