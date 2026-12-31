---
title: 'computeExpression: adicione um campo em um dataflow'
description: Adicione um nó computeExpression e use um case em SAQL para numerar os estágios de vendas, para os gráficos ordenarem como a sua equipe vende.
lang: pt
section: dataflows
number: 4
slug: how-to-add-a-computed-field
nav: Campo calculado
icon: calculator
permalink: "/pt/dataflows/how-to-add-a-computed-field/"
video: fiVVRLc58Yw
start: 704.5
end: 894.3
moments:
- at: 704
  label: Escolha onde o nó entra
- at: 750
  label: Dê um nome ao nó e escolha a origem
- at: 764
  label: O que significa merge with source
- at: 790
  label: Escreva o campo de ordem dos estágios
- at: 846
  label: Teste o SAQL antes de colar
questions:
- q: O que Merge with source faz em um nó computeExpression?
  a: Ligado, a saída tem todos os campos de entrada mais os novos. Desligado, só os campos novos seguem para o próximo nó.
- q: Por que colocar um case no dataflow e não no dashboard?
  a: Ele é calculado uma vez, na carga dos dados, e todas as lentes e dashboards usam a mesma regra. No dashboard, rodaria em cada consulta e seria copiado em muitos lugares.
snippets:
- title: Numerar os estágios de vendas
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then "1. Qualification"
      when 'StageName' == "Needs Analysis" then "2. Needs Analysis"
      when 'StageName' == "Negotiation/Review" then "3. Negotiation"
      when 'StageName' == "Closed Won" then "4. Won"
      when 'StageName' == "Closed Lost" then "5. Lost"
      else "Other"
    end
links:
- title: 'Salesforce Ben: visão geral das transformações de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Um nó computeExpression trabalha com uma linha de cada vez. Aqui ele coloca um número em cada nome de estágio, porque os gráficos ordenam texto pelo alfabeto e não pelo processo de vendas.

1. Encontre o último nó antes do nó register e lembre o nome. Você precisa dele no próximo passo.
2. Adicione um nó compute expression e escolha aquele nó como origem.
3. Deixe **Merge with source** (juntar com a origem) ligado, ou seus campos originais vão sumir.
4. Adicione um campo, defina o tipo como Text e cole uma expressão `case`.
5. Salve.

Coloque o nó depois de todos os augments cujos campos você usa. Um campo da conta não existe antes de a conta ser juntada.

A caixa não confere o seu SAQL. Um erro só aparece quando o dataflow roda. Teste a expressão primeiro no editor SAQL de uma lente e depois copie.

Sempre escreva um `else`, para um estágio adicionado no ano que vem ainda receber um valor.
