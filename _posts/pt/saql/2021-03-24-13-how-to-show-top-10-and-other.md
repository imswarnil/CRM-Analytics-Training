---
title: Top 10 mais Other em SAQL com offset e union
description: Mostre as dez maiores contas e junte o resto em uma barra Other. Use limit na primeira parte, offset no restante e union para juntar.
lang: pt
section: saql
number: 13
slug: how-to-show-top-10-and-other
nav: Top 10 mais Other
icon: trophy
permalink: "/pt/saql/how-to-show-top-10-and-other/"
video: i0cy9wol9Oo
start: 668.7
end: 944.5
moments:
- at: 668
  label: 'A pergunta: top dez e o resto'
- at: 743
  label: 'Primeira parte: limit 10'
- at: 768
  label: Carregue o dataset só uma vez
- at: 809
  label: 'Segunda parte: offset 10'
- at: 862
  label: Coloque o resto em Other
- at: 911
  label: Junte os dois e desenhe o gráfico
questions:
- q: Em que ordem vêm order, offset e limit?
  a: Primeiro order, depois offset, depois limit. Offset sem ordenação não faz sentido, porque as linhas puladas poderiam ser quaisquer.
- q: Por que um gráfico Top 10 sem "Other" às vezes engana?
  a: Os usuários não veem quanto está faltando. Dez contas podem ser a maior parte do negócio ou só um pedacinho.
- q: O que faz group by all?
  a: Junta todas as linhas em um grupo, então os agregados devolvem uma só linha com o total.
snippets:
- title: As dez maiores contas e Other
  lang: saql
  code: |
    data = load "opportunities";
    top10 = group data by 'Account.Name';
    top10 = foreach top10 generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    top10 = order top10 by 'sum_Amount' desc;
    top10 = limit top10 10;
    rest = group data by 'Account.Name';
    rest = foreach rest generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    rest = order rest by 'sum_Amount' desc;
    rest = offset rest 10;
    rest = group rest by all;
    rest = foreach rest generate "Other" as 'Account', sum('sum_Amount') as 'sum_Amount';
    final = union top10, rest;
links:
- title: 'Guia de SAQL: offset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-offset.html
---
Um gráfico top dez esconde o resto do negócio. Uma barra a mais, "Other", mostra o tamanho desse resto.

1. Carregue o dataset uma vez e dê a esse fluxo um nome próprio.
2. **Primeira parte.** Agrupe por conta, some o valor, ordene do maior para o menor e pegue dez linhas com `limit`.
3. **Segunda parte.** Faça o mesmo agrupamento e ordenação, mas pule as dez primeiras linhas com `offset`.
4. Coloque o que sobrar em um único grupo chamado "Other".
5. Junte as duas partes com `union`.

As duas partes precisam usar a mesma ordenação. Senão, uma conta pode aparecer no top dez e em "Other", ou em nenhum.

Os nomes de campos também precisam ser iguais, ou o `union` não consegue alinhá-los.

É fácil testar o offset: defina 9 e a décima conta deve aparecer como a primeira do resto. Volte para 10 e ela some.
