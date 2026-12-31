---
title: 'Estrutura de consulta SAQL: load, group, foreach, limit'
description: 'Leia uma consulta SAQL linha por linha: carregue o dataset, filtre cedo, agrupe, monte as colunas com foreach, depois ordene, pule e limite as linhas.'
lang: pt
section: saql
number: 2
slug: how-to-read-a-query
nav: Ler uma consulta
icon: list-ordered
permalink: "/pt/saql/how-to-read-a-query/"
video: jBpda8PQX58
start: 157.3
end: 337.1
moments:
- at: 157
  label: Para que serve o SAQL
- at: 181
  label: 'load: escolha o dataset'
- at: 211
  label: 'group: de muitas linhas a poucas'
- at: 225
  label: 'foreach: uma linha por grupo'
- at: 240
  label: Filtrar antes ou depois
- at: 267
  label: 'offset: pular linhas'
- at: 311
  label: Onde achar a consulta
questions:
- q: O que faz um comando foreach?
  a: Define as colunas do resultado. Para cada linha ou grupo, cria os campos que você lista, com um nome depois de as. Esse passo se chama projeção.
- q: Qual é a diferença entre um filtro antes e depois do foreach?
  a: Antes do foreach, ele remove linhas do dataset antes do cálculo, o que também é mais rápido. Depois, remove linhas prontas e pode usar colunas calculadas, como uma soma.
- q: Quantas linhas uma consulta SAQL devolve sem um comando limit?
  a: Até 10.000. Consultas feitas no designer normalmente têm um limit de 2.000 no texto.
snippets:
- title: Todas as partes habituais em ordem
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by 'Account.Type' == "Customer";
    q = group q by 'Owner.Name';
    q = foreach q generate 'Owner.Name' as 'Owner.Name', sum('Amount') as 'sum_Amount';
    q = filter q by 'sum_Amount' > 1000000;
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Guia de SAQL: escreva sua primeira consulta'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
Leia uma consulta SAQL de cima para baixo. Cada linha pega um conjunto de linhas, muda e dá um nome. Esse nome muitas vezes é `q` em todas, mas pode ser qualquer um.

1. **load** abre o dataset.
2. **filter** mantém as linhas necessárias. Faça cedo, porque menos linhas deixam todos os passos seguintes mais rápidos.
3. **group** junta linhas, por exemplo um grupo por divisão.
4. **foreach** monta a saída: uma linha por grupo, com as colunas que você nomear.
5. **order** ordena.
6. **offset** pula linhas. Você raramente precisa, mas ajuda em "tudo depois dos dez primeiros".
7. **limit** para depois de um número de linhas.

Um filtro também pode vir depois do `foreach`. Aí ele atua em resultados prontos, por exemplo só divisões acima de um milhão.

Para ver isso na sua org, monte um gráfico qualquer e mude a lente para o modo SAQL. Mude uma coisa no gráfico e veja qual linha mudou.
