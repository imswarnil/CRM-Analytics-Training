---
title: 'SAQL union: transforme duas colunas em linhas'
description: Crie um fluxo para cada ano com os mesmos nomes de campos e junte com union. O resultado tem uma coluna de ano que funciona em qualquer gráfico.
lang: pt
section: saql
number: 5
slug: how-to-turn-columns-into-rows-with-union
nav: Juntar com union
icon: rows-3
permalink: "/pt/saql/how-to-turn-columns-into-rows-with-union/"
video: jBpda8PQX58
start: 775.1
end: 1098.3
moments:
- at: 775
  label: Como a consulta é montada
- at: 804
  label: Fluxos e o limite
- at: 846
  label: 'Primeiro fluxo: ano passado'
- at: 915
  label: Rode depois de cada mudança
- at: 952
  label: 'Segundo fluxo: este ano'
- at: 993
  label: Junte com union
- at: 1053
  label: De volta a um gráfico
questions:
- q: O que o union faz em SAQL?
  a: Coloca as linhas de dois ou mais fluxos umas embaixo das outras. Os fluxos precisam ter os mesmos nomes de campos e a mesma estrutura.
- q: Qual fluxo uma consulta SAQL mostra?
  a: O último. Os fluxos acima são só passos no caminho, o que ajuda quando você testa a consulta por partes.
- q: Qual é a diferença entre union e cogroup?
  a: O union adiciona linhas umas embaixo das outras. O cogroup faz correspondência de grupos de dois fluxos por um campo comum e coloca os valores lado a lado.
snippets:
- title: Dois fluxos, um resultado
  lang: saql
  code: |
    q = load "opportunities";
    a = filter q by 'CloseDate_Year' == "2018";
    b = filter q by 'CloseDate_Year' == "2019";
    result = group a by all, b by all;
    result = foreach result generate sum(a.'Amount') as 'last_year', sum(b.'Amount') as 'this_year';
    f1 = foreach result generate "2018" as 'my_year', 'last_year' as 'my_amount';
    f2 = foreach result generate "2019" as 'my_year', 'this_year' as 'my_amount';
    final = union f1, f2;
    final = limit final 2000;
links:
- title: 'Guia de SAQL: union'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-union.html
---
A consulta já devolve uma linha com o ano passado e este ano. Agora monte um pequeno fluxo para cada ano.

1. O primeiro fluxo pega o ano passado. Ele cria um campo de texto para o ano e um campo para o valor.
2. O segundo faz o mesmo para este ano, com exatamente os mesmos dois nomes de campos.
3. O `union` coloca um embaixo do outro.
4. Um limit no fim atua no fluxo final.

Valores de texto vão entre aspas duplas. Nomes de campos vão entre aspas simples. Misturá-los dá erro.

Rode a consulta depois de cada linha nova. O SAQL mostra só o último fluxo, então você vê cada parte enquanto monta. No vídeo, um nome de fluxo errado na linha do limit traz de volta o resultado antigo. Confira isso primeiro quando uma mudança parecer não fazer nada.

Antes de escolher Done, mude da tabela de volta para um tipo de gráfico. Mudanças posteriores nos filtros precisam ser feitas no texto SAQL.
