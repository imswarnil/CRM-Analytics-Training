---
title: Variação de um período para outro (period over period)
description: 'Calcule a variação mês a mês em uma compare table: edite uma coluna clonada, escolha a função Period Over Period e mostre como porcentagem.'
lang: pt
section: compare-tables
number: 2
slug: how-to-show-change-between-periods
nav: Entre períodos
icon: percent
permalink: "/pt/compare-tables/how-to-show-change-between-periods/"
video: N9PnO2TVC1o
start: 159.4
end: 310.2
moments:
- at: 159
  label: Edite a coluna clonada
- at: 171
  label: Fórmulas simples usam letras maiúsculas
- at: 185
  label: Funções para números, datas e texto
- at: 223
  label: As funções de janela prontas
- at: 249
  label: Escolha period over period
- at: 262
  label: Qual formato de número prevalece
questions:
- q: O que uma função de janela faz em SAQL?
  a: Ela calcula ao longo das linhas de um resultado agrupado, como um total acumulado, um ranking ou a variação em relação à linha anterior. Usa a cláusula over com um intervalo de linhas, uma partição e uma ordem.
- q: Por que a primeira linha de uma coluna period over period está vazia?
  a: Não há linha anterior para comparar, então o resultado é nulo. Esconda, ou substitua com coalesce se um zero for mesmo correto.
- q: Você muda o formato de número no campo do dataset, mas a compare table ignora. Por quê?
  a: Um formato definido na coluna da compare table vence o formato do campo do dataset. Mude na própria coluna.
snippets:
- title: Variação mês a mês em SAQL
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', sum('Amount') as 'A', ((sum('Amount') - sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month'))) / (sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month')))) as 'B';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
    q = limit q 2000;
- title: Fórmulas simples de coluna
  lang: text
  code: |
    A/B
    A-B
    (A-B)/B
---
Você tem a soma do valor por mês na coluna A e um clone na coluna B. Agora transforme o clone na variação em relação ao mês anterior.

1. Abra o menu da coluna clonada e escolha **Edit this Column** (editar esta coluna).
2. Dê um nome a ela.
3. Abra a lista f(x) e escolha **Period Over Period**.
4. Escolha a medida, month over month (mês sobre mês) e percentage change (variação percentual).
5. Escolha um formato de porcentagem e aplique.

O mesmo painel aceita fórmulas simples com as letras das colunas, como A/B ou A-B. As letras precisam ser maiúsculas. Ele também tem funções para números, datas e texto, e outras prontas: total acumulado, posição em um grupo, porcentagem de um grupo e janela móvel.

O formato que você define aqui vence o formato salvo no campo do dataset, então mude aqui se estiver errado.

O primeiro mês não mostra valor. Está certo, porque não existe mês antes dele.
