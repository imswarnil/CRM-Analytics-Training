---
title: Adicione símbolos a uma tabela com SAQL case
description: Use uma expressão case para colocar setas ou emojis ao lado dos números em uma values table, e coalesce para tratar vazios antes de comparar.
lang: pt
section: saql
number: 14
slug: how-to-add-symbols-with-case
nav: Símbolos na tabela
icon: smile
permalink: "/pt/saql/how-to-add-symbols-with-case/"
video: i0cy9wol9Oo
start: 947.9
end: 1092.3
moments:
- at: 947
  label: Uma tabela mais fácil de ler
- at: 996
  label: coalesce e case
- at: 1020
  label: Monte em uma values table
- at: 1048
  label: A tabela pronta
questions:
- q: Em que comando SAQL você pode usar case?
  a: No foreach. Não dá para usar em filter, group ou order. Crie o campo com case primeiro e depois use esse campo no comando seguinte.
- q: O que o case devolve quando nenhuma condição é verdadeira e não há else?
  a: Nulo. Adicione um else para toda linha ter um valor.
snippets:
- title: Um rótulo de tamanho com um símbolo
  lang: saql
  code: |
    q = load "opportunities";
    q = foreach q generate 'Name' as 'Name', 'Amount' as 'Amount', (case when coalesce('Amount', 0) >= 100000 then "▲ High" when coalesce('Amount', 0) >= 20000 then "● Medium" else "▼ Low" end) as 'Size';
    q = order q by 'Amount' desc;
    q = limit q 100;
links:
- title: 'Guia de SAQL: case'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-casesearch.html
---
Uma tabela longa de números é difícil de ler. Um pequeno símbolo ao lado do número mostra na hora onde olhar.

Você não precisa de imagens. O SAQL pode escrever qualquer caractere como texto, inclusive setas e emojis:

1. Crie uma consulta e mude para uma values table com os campos necessários.
2. Abra o modo SAQL.
3. Adicione um campo com `case`. Cada `when` testa uma condição e `then` dá o símbolo.
4. Termine com `else` e `end`.
5. Rode a consulta.

Números vazios pedem atenção. Um nulo não pode ser comparado, então a linha cai no `else`. Se um valor vazio deve contar como zero, envolva-o em `coalesce` primeiro.

Adicione uma palavra ao símbolo, como "High" ou "Low". Só a cor não ajuda quem não distingue vermelho de verde, e o texto também funciona em um arquivo exportado.

Para cores simples por limite, a formatação condicional no widget é mais rápida e não precisa de SAQL.
