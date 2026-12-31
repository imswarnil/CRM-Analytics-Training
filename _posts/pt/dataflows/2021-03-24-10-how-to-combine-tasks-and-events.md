---
title: Crie um dataset de atividades com append
description: O Salesforce guarda atividades em dois objetos, Task e Event. Leia os dois, dê os mesmos campos e junte com append em um só dataset de atividades.
lang: pt
section: dataflows
number: 10
slug: how-to-combine-tasks-and-events
nav: Unir tarefas e eventos
icon: list-plus
permalink: "/pt/dataflows/how-to-combine-tasks-and-events/"
video: RMf50gmKnng
start: 427.1
end: 578.9
moments:
- at: 427
  label: Por que atividades precisam de dois objetos
- at: 457
  label: Use o app de vendas como exemplo
- at: 484
  label: Ache os nós de eventos
- at: 512
  label: Tarefas e depois append
- at: 546
  label: Os cinco nós que você precisa
questions:
- q: Como criar um dataset com todas as atividades do Salesforce?
  a: Leia Task e Event com dois nós digest, adicione campos correspondentes a cada um, faça o append e registre o resultado. Adicione um campo de tipo para ainda conseguir diferenciá-los.
- q: Duas origens têm colunas diferentes. O que você faz antes do append?
  a: Dê às duas os mesmos nomes e tipos de campo e preencha os que faltam com um valor fixo. Em um dataflow também dá para permitir um esquema disjunto, que deixa os valores faltantes vazios.
snippets:
- title: Append de duas origens
  lang: json
  code: |
    {
      "Append_Activities": {
        "action": "append",
        "parameters": {
          "sources": ["Add_Fields_To_Task", "Add_Fields_To_Event"]
        }
      }
    }
links:
- title: 'Salesforce Ben: visão geral das transformações de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
"Mostre todas as atividades" é um dos pedidos mais comuns, e não existe um único objeto Activity para ler. Ligações e afazeres estão em Task. Reuniões estão em Event. Você precisa juntá-los.

São cinco nós:

1. Ler Event.
2. Ler Task.
3. Adicionar campos a Event.
4. Adicionar campos a Task.
5. Fazer append dos dois.

Os passos 3 e 4 são o trabalho de verdade. Os dois lados devem ter as mesmas colunas com os mesmos nomes. Adicione um campo que diga "Task" ou "Event", ou não vai conseguir separá-los depois. Após o append, você pode buscar o proprietário ou juntar o resultado com contas e oportunidades.

Você não precisa inventar isso. Crie o app Sales Analytics a partir do modelo, abra o dataflow dele e busque por "event". Os nós estão lá com todos os campos, e você pode copiá-los da visão JSON. Vale a pena mesmo que ninguém vá usar o app.
