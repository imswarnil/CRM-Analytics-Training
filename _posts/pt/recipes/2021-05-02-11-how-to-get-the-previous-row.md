---
title: Pegue a linha anterior com lag em uma receita
nav: Linha anterior com lag
description: Ligue multiple row formula e use lag para ler a linha anterior. Particione por oportunidade e ordene por data, ou vem o valor de outro negócio.
lang: pt
section: recipes
number: 11
slug: how-to-get-the-previous-row
icon: history
permalink: "/pt/recipes/how-to-get-the-previous-row/"
video: spvKiA4n-w4
start: 554.0
end: 926.3
moments:
- at: 554
  label: Snapshots dos mesmos negócios
- at: 605
  label: O valor anterior
- at: 646
  label: Ligue multiple row formula
- at: 764
  label: Particione por oportunidade
- at: 789
  label: Ordene pela data do snapshot
- at: 873
  label: Faça o mesmo para o estágio
questions:
- q: O que é uma função de janela em uma receita?
  a: Uma fórmula que pode ler outras linhas do mesmo grupo, como a anterior ou um total acumulado. Diferente de um agregado, ela mantém todas as linhas.
- q: O lag devolve o valor de uma oportunidade diferente. O que está errado?
  a: A partição está faltando ou usa o campo errado. Particione pelo ID da oportunidade para a fórmula nunca ler de um negócio para outro.
snippets:
- title: Valor anterior (Multiple row formula ligado)
  lang: text
  code: |
    Formula:       lag(Amount)
    Partition by:  OpportunityId
    Order by:      SnapshotDate, ascending
links:
- title: 'Salesforce Blogger: boas práticas da plataforma de dados do CRM Analytics'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
O arquivo de exemplo tem as mesmas poucas oportunidades em várias datas. Em cada linha, você quer ver qual era o valor uma data antes.

Uma fórmula normal vê uma linha de cada vez. Para ler outras linhas, abra **Custom Formula** e ligue **Multiple row formula** (fórmula de várias linhas). Depois defina:

- **Formula:** `lag(Amount)`, que lê a linha anterior.
- **Partition by:** a oportunidade. As linhas ficam em grupos separados, então um negócio nunca pega o valor de outro.
- **Order by:** a data do snapshot, crescente. "Antes" não significa nada sem uma ordem.

Escolha o tipo de saída, chame o campo de "Previous Amount" e clique em Apply. Faça o mesmo com o campo de estágio e escolha texto como saída.

A primeira linha de cada negócio não tem nada antes, então é nula. Isso não é zero. Para texto, você pode definir um padrão como "N/A".

O `lead` funciona do mesmo jeito no outro sentido. A Salesforce lista os demais, como `first_value` e `rank`, na página de ajuda sobre funções de janela.
