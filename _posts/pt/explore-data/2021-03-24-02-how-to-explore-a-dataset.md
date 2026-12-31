---
title: Como explorar um dataset em uma lente
nav: Explorar um dataset
description: Abra um dataset, mude a medida, agrupe e divida as barras, mostre só os três primeiros e filtre as linhas, sem escrever código.
lang: pt
section: explore-data
number: 2
slug: how-to-explore-a-dataset
icon: chart-bar
permalink: "/pt/explore-data/how-to-explore-a-dataset/"
video: G3NLtd5A1VM
start: 175.0
end: 335.3
moments:
- at: 175
  label: Abra o dataset
- at: 200
  label: Mude a medida
- at: 230
  label: Agrupe e divida o gráfico
- at: 257
  label: Desfaça seus passos
- at: 269
  label: Mostre os três primeiros
- at: 319
  label: Adicione um filtro
questions:
- q: Como você mostra as 10 maiores contas por valor em uma lente?
  a: Defina a medida como a soma do valor, agrupe pelo nome da conta, ordene do maior para o menor e defina o limite da consulta como 10.
- q: Qual é a diferença entre um filtro e um limite de consulta?
  a: Um filtro remove linhas antes de os números serem calculados. Um limite só corta quantas linhas de resultado aparecem, então o efeito depende da ordenação.
snippets:
- title: Três maiores contas por valor
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'Total';
    q = order q by 'Total' desc;
    q = limit q 3;
---
Selecione um dataset no Analytics Studio e ele abre como uma lente, com uma barra que conta todas as linhas. Se um novo não aparecer, atualize a página.

A partir daqui você dá forma à pergunta:

- **Medida**: selecione o nome dela para mudar a contagem de linhas para, por exemplo, a soma do valor. Dá para adicionar uma segunda.
- **Grupo**: escolha um campo para as barras, como o tipo de conta.
- **Trellis**: divida o gráfico em gráficos pequenos, um para cada tipo de oportunidade.
- **Filtro**: mantenha só algumas linhas, por dimensão, data ou medida.
- **Query limit** (limite da consulta): mostre só os primeiros resultados.

O desfazer volta um passo de cada vez, então experimente à vontade.

O limite causa a maioria dos erros. Ele corta a lista depois da ordenação. Ordene o valor do maior para o menor, e um limite de três dá os três melhores. Ordene ao contrário e você tem os três piores. Sem ordenação nenhuma, os três que você vê não significam nada.
