---
title: Copie um dashboard para outra org com JSON
description: 'Mova um dashboard para outra org à mão: carregue o dataset, ache o ID novo, troque o ID antigo no JSON e cole o arquivo em um dashboard em branco.'
lang: pt
section: bindings
number: 7
slug: how-to-copy-a-dashboard-to-another-org
nav: Copiar um dashboard
icon: copy
permalink: "/pt/bindings/how-to-copy-a-dashboard-to-another-org/"
video: cTMxqvR6Txc
start: 0.2
end: 298.6
moments:
- at: 0
  label: O plano em resumo
- at: 54
  label: Crie o dataset a partir de um CSV
- at: 120
  label: Por que o ID do dataset é um problema
- at: 148
  label: Ache o ID na sua org
- at: 205
  label: Troque o ID antigo em todo lugar
- at: 268
  label: Cole em um dashboard em branco
questions:
- q: Um dashboard colado mostra erros em todo widget. O que conferir primeiro?
  a: O ID e o nome do dataset no JSON. O ID é diferente em cada org, então o antigo não aponta para nada.
- q: Como achar o ID de um dataset para o JSON do dashboard?
  a: Faça uma pequena consulta nesse dataset em qualquer dashboard e abra o JSON. A seção datasets no final mostra o nome e o ID.
snippets:
- title: O que você procura no arquivo
  lang: json
  code: |
    "datasets": [
      {
        "id": "0FbXX0000000001CAA",
        "label": "Sample Data Bindings 101",
        "name": "Sample_Data_Bindings_101"
      }
    ]
---
O dashboard de prática de bindings vem de outra org. Você pode trazê-lo para a sua à mão.

1. Crie o dataset a partir do arquivo CSV. Mantenha o nome sugerido, para só o ID ser diferente.
2. Abra o arquivo do dashboard em um editor de JSON. 
3. Na sua org, crie um dashboard em branco, adicione uma consulta no dataset novo e abra o JSON.
4. Copie o ID do dataset do final desse arquivo.
5. No editor, troque todas as cópias do ID antigo pelo novo. Busque de novo para conferir que não sobrou nenhuma.
6. Copie o arquivo inteiro, cole sobre o JSON do dashboard em branco e escolha Done.

Cada org cria o próprio ID, e ele aparece em toda consulta. Por isso uma cópia esquecida dá um widget quebrado.

Isso serve para prática ou um único dashboard. Para releases de verdade, use change sets ou outra ferramenta de implantação, para nada depender de copiar e colar.
