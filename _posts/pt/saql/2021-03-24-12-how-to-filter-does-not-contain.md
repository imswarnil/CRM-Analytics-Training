---
title: 'Filtro SAQL: não contém (does not contain)'
description: No vídeo o menu de filtro tem contains, mas não o contrário. Defina contains, abra o SAQL e ponha um ponto de exclamação antes da condição.
lang: pt
section: saql
number: 12
slug: how-to-filter-does-not-contain
nav: Não contém
icon: ban
permalink: "/pt/saql/how-to-filter-does-not-contain/"
video: i0cy9wol9Oo
start: 529.0
end: 667.9
moments:
- at: 529
  label: O filtro que falta
- at: 575
  label: Comece com contains
- at: 601
  label: Inverta em SAQL
- at: 627
  label: Filtros de nulo para medidas
questions:
- q: Como excluir em SAQL todos os estágios que contêm "Closed"?
  a: 'Coloque um ponto de exclamação antes da condição entre parênteses: !(''StageName'' matches "Closed").'
- q: O operador matches diferencia letras maiúsculas?
  a: Não. Ele acha o texto em qualquer lugar do valor, sejam quais forem as maiúsculas. Não aceita curingas nem busca por um único caractere.
snippets:
- title: Tudo menos as correspondências
  lang: saql
  code: |
    q = load "accounts";
    q = filter q by !('Industry' matches "en");
    q = group q by 'Industry';
    q = foreach q generate 'Industry' as 'Industry', count() as 'count';
links:
- title: 'Guia de SAQL: operadores de comparação'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-comparison.html
---
Você quer todos os setores, menos os que têm "en" no nome. O menu de filtro do vídeo tem equals, does not equal e contains. Não tem "does not contain".

Deixe o menu fazer a maior parte:

1. Adicione um filtro no setor com **contains** e seu texto.
2. Olhe o resultado primeiro. Você deve ver só o que quer remover, aqui Energy e Engineering.
3. Mude para o modo SAQL. O filtro usa a palavra `matches`.
4. Coloque a condição entre parênteses e um ponto de exclamação antes.
5. Rode a consulta e volte ao gráfico.

O passo 2 vale o tempo. Textos curtos combinam com mais coisas do que você espera. "en" também faz parte de "Entertainment" e "Government". Se inverter o filtro sem olhar, você remove linhas de que ninguém sente falta até mais tarde.

Para números, você não precisa de SAQL. O menu de filtro já tem "is null" e "is not null".
