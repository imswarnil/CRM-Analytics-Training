---
title: O que é um arquivo XMD?
nav: O que o XMD guarda
description: O arquivo XMD guarda rótulos, cores, formatos de número e colunas padrão de um dataset. Veja como o painel Fields de uma lente o muda para você.
lang: pt
section: xmd
number: 1
slug: what-is-an-xmd-file
icon: file-json
permalink: "/pt/xmd/what-is-an-xmd-file/"
video: JVyC97f0FKE
start: 3.3
end: 62.1
moments:
- at: 3
  label: Um XMD para cada dataset
- at: 16
  label: Edite pelo painel Fields
- at: 28
  label: A permissão necessária
- at: 42
  label: Rótulos, cores e formatos
questions:
- q: Você precisa escrever JSON para mudar o XMD de um dataset?
  a: Raramente. O painel Fields de uma lente cobre quase tudo. Você edita o arquivo para o resto, como esconder um campo da lista de campos.
- q: Você envia um arquivo XMD com só um rótulo novo. O que acontece com as outras configurações?
  a: Elas se perdem. Um envio substitui todas as personalizações do dataset, então baixe o arquivo atual, mude e envie o arquivo inteiro.
- q: Esconder um campo no XMD é um jeito de protegê-lo?
  a: Não. Ele só some da lista de campos. As pessoas ainda podem usá-lo em SAQL, no JSON do dashboard ou pela API.
snippets:
- title: Rótulo e formato de moeda para uma medida
  lang: json
  code: |
    "measures": [
      {
        "field": "Amount",
        "label": "Amount (USD)",
        "format": {
          "customFormat": "[\"$#,###,###.##\",1]"
        },
        "showInExplorer": true
      }
    ]
links:
- title: 'Salesforce Developers: configure o XMD de um dataset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-edit.html
- title: 'Salesforce Developers: formate campos e valores'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-formatting-dataset-fields-and-values.html
---
XMD significa extended metadata (metadados estendidos). Cada dataset tem o próprio arquivo XMD, um arquivo JSON que diz como os campos aparecem. Os dados em si não mudam.

Ele guarda:

- rótulos de campos e valores
- cores para valores, como verde para Closed Won
- formatos de número, também para medidas que você calcula em uma consulta
- as colunas padrão de uma values table

Você não precisa abrir o arquivo para isso. Explore o dataset em uma lente, abra **Fields** e faça a mudança. O CRM Analytics grava no XMD. O editor de consultas dentro de um dashboard não oferece isso, então vá à lente.

Para todo o resto, abra a página de edição do dataset, baixe o XMD, mude em um editor de texto e envie. Você precisa da permissão para editar dataflows ou para enviar dados externos.

Um envio substitui o arquivo inteiro. Se sua versão não for válida, a formatação volta ao padrão. Guarde uma cópia da última boa.
