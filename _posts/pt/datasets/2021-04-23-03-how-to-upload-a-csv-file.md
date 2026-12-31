---
title: Como enviar um arquivo CSV
nav: Enviar um CSV
description: Transforme um CSV em dataset com poucos cliques, corrija um número que deveria ser texto e saiba como automatizar envios repetidos.
lang: pt
section: datasets
number: 3
slug: how-to-upload-a-csv-file
icon: file-up
permalink: "/pt/datasets/how-to-upload-a-csv-file/"
video: "-0mp2mUjyVI"
start: 398.4
end: 702.2
moments:
- at: 398
  label: O arquivo de exemplo
- at: 454
  label: Comece o envio
- at: 496
  label: O arquivo de schema
- at: 523
  label: Mude uma medida para dimensão
- at: 625
  label: Automatize envios repetidos
questions:
- q: Você envia um CSV e o código postal vira uma medida. O que você faz?
  a: Mude o campo para dimensão na tela de prévia antes de terminar o envio. Como número, ele pode perder zeros à esquerda, e somar códigos postais não significa nada.
- q: Para que serve o arquivo de metadados em um envio de CSV?
  a: 'É um arquivo JSON que descreve cada coluna: nome, tipo, formato de data e opções como vários valores em um campo. Edite-o quando a tela de envio não oferecer a configuração que você precisa.'
- q: Como você automatizaria uma carga diária de CSV?
  a: Use uma ferramenta de ETL ou um script que chama a External Data API. O Dataset Utils, uma ferramenta de código aberto no GitHub, também carrega arquivos, mas não tem suporte oficial.
snippets:
- title: Marque uma coluna como multivalor no arquivo de metadados
  lang: json
  code: |
    {
      "fullyQualifiedName": "Partners.Regions",
      "name": "Regions",
      "label": "Regions",
      "type": "Text",
      "isMultiValue": true,
      "multiValueSeparator": ";"
    }
links:
- title: 'GitHub: Analytics Cloud Dataset Utils'
  url: https://github.com/forcedotcom/Analytics-Cloud-Dataset-Utils
---
Enviar um CSV é o jeito mais rápido de colocar dados externos, por exemplo valores de faturas exportados de um sistema financeiro.

1. No Analytics Studio, escolha **Create**, depois **Dataset**, depois **CSV File**.
2. Escolha o arquivo, dê um nome ao dataset e escolha o app que vai guardá-lo.
3. Confira a prévia. Cada coluna é uma dimensão, uma medida ou uma data.
4. Corrija qualquer palpite errado e envie.

O passo 3 é o que as pessoas fazem com pressa. Um código postal parece um número, então pode chegar como medida. Você quer agrupar por ele, não somar, então mude para dimensão.

Algumas configurações não estão na tela, como uma coluna que guarda vários valores. Para essas, baixe o arquivo de schema, edite e envie de novo com os dados.

Um envio acontece uma vez. Não há receita nem dataflow por trás, então nada o atualiza. Se o arquivo chega todo dia, automatize a carga. O Dataset Utils consegue, mas não tem suporte oficial.
