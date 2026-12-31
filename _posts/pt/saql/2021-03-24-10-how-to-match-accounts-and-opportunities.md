---
title: 'Contas sem oportunidades: faça a correspondência em SAQL'
description: Quais contas não têm oportunidades? Combine contas e oportunidades com um left cogroup. As contas sem par mostram um valor vazio.
lang: pt
section: saql
number: 10
slug: how-to-match-accounts-and-opportunities
nav: Veja as lacunas
icon: unplug
permalink: "/pt/saql/how-to-match-accounts-and-opportunities/"
video: i0cy9wol9Oo
start: 0.8
end: 305.0
moments:
- at: 0
  label: Perguntas sobre o que falta
- at: 40
  label: Receita ou consulta?
- at: 77
  label: Prepare as duas consultas
- at: 134
  label: Confira os nomes de datasets e campos
- at: 221
  label: Escreva o left cogroup
- at: 262
  label: Leia os valores vazios
questions:
- q: Quando achar contas sem oportunidades em uma receita e não em SAQL?
  a: Quando os datasets são muito grandes ou muitos dashboards precisam da resposta. A receita calcula uma vez, e o dashboard só filtra por uma flag.
- q: Por que as contas precisam estar à esquerda neste cogroup?
  a: Um left cogroup mantém todos os grupos do primeiro fluxo. As contas são o que você quer manter, mesmo sem correspondência.
snippets:
- title: Todas as contas, com o par
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = limit q 2000;
links:
- title: 'Guia de SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
"Mostre todas as contas sem oportunidades" é um pedido comum, e difícil, porque você pede registros que não existem. Um gráfico normal de oportunidades não os mostra.

A ideia é combinar duas listas e olhar as lacunas:

1. Coloque no dashboard uma consulta em contas e uma em oportunidades, as duas por nome da conta.
2. Em SAQL, carregue os dois datasets.
3. Use `cogroup` com `left`, para toda conta ficar, com ou sem par.
4. Mostre o nome da conta dos dois lados e uma contagem.

Contas com negócios têm um nome nas duas colunas. As outras têm nulo na segunda. São essas que você procura.

Confira os nomes antes de rodar. `opportunity` e `opportunities` podem existir na mesma org, e o campo de conta pode se chamar `Account.Name` ou `AccountId.Name`.

Com dezenas de milhões de linhas, faça isso em uma receita, e não a cada carga de página.
