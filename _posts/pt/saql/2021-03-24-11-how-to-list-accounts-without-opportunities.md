---
title: Liste contas sem oportunidades em SAQL
description: Filtre a lista combinada com is null, remova a coluna auxiliar e confira o resultado. Hoje um anti join dá a mesma lista em menos linhas.
lang: pt
section: saql
number: 11
slug: how-to-list-accounts-without-opportunities
nav: Manter só as lacunas
icon: filter-x
permalink: "/pt/saql/how-to-list-accounts-without-opportunities/"
video: i0cy9wol9Oo
start: 304.8
end: 528.9
moments:
- at: 304
  label: Filtre com is null
- at: 335
  label: Ou filtre uma contagem igual a zero
- at: 364
  label: Remova a coluna auxiliar
- at: 414
  label: Coloque no dashboard
- at: 444
  label: Compare com a outra lista
questions:
- q: O que faz um anti join em SAQL?
  a: Devolve as linhas do primeiro fluxo que não têm par no segundo. Um semi join é o contrário e devolve só as linhas que têm par.
- q: Por que o filtro no nome de conta vazio não pode vir antes do foreach?
  a: O nulo só aparece depois que os dois fluxos são combinados e projetados. Antes disso, não existe essa coluna para filtrar.
- q: Como testar um valor vazio em SAQL?
  a: Com is null e is not null. Uma comparação com == não funciona, porque nulo não pode ser comparado.
snippets:
- title: O jeito do vídeo
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = filter q by 'Opp_Account' is null;
    q = foreach q generate 'Name' as 'Name', 'count' as 'count';
- title: 'Mais curto hoje: um anti join'
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = join acc by ('Id') anti, opp by ('AccountId');
    q = foreach q generate 'Id' as 'Id', 'Name' as 'Name';
    q = limit q 2000;
links:
- title: 'Guia de SAQL: semi e anti join'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-join-semi-anti.html
---
A lista combinada tem nulo para cada conta sem oportunidades. Duas linhas terminam o trabalho.

1. **Filtre** as linhas prontas com `is null`. Só ficam as contas sem par.
2. **Projete de novo** sem a coluna auxiliar. Ela era necessária para o teste, mas agora está vazia em todas as linhas.

Você também poderia contar as oportunidades e manter as linhas em que a contagem é zero. Escolha a versão que achar mais fácil de ler.

Depois confira a resposta. Coloque ao lado um segundo gráfico com as contas que têm oportunidades. Nenhum nome deve estar nos dois. Leva um minuto e pega um nome de campo errado, que colocaria todas as contas na lista.

O SAQL hoje tem um jeito mais curto que não está no vídeo: `join` com `anti`. Ele devolve as linhas do primeiro fluxo sem par no segundo. Use no ID do registro, já que duas contas podem ter o mesmo nome.
