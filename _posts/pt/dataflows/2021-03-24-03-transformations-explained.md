---
title: Transformações de dataflow explicadas de forma simples
description: 'O que cada nó faz: sfdcDigest, digest, edgemart, append, augment, compute, flatten, filter, slice, update e register, e quando usar cada um.'
lang: pt
section: dataflows
number: 3
slug: transformations-explained
nav: As transformações
icon: shapes
permalink: "/pt/dataflows/transformations-explained/"
video: fiVVRLc58Yw
start: 423.2
end: 704.7
moments:
- at: 423
  label: Criador de datasets
- at: 449
  label: sfdcDigest lê um objeto do Salesforce
- at: 550
  label: Edgemart carrega um dataset pronto
- at: 570
  label: Append e augment
- at: 616
  label: Duas formas de calcular um campo
- at: 645
  label: Flatten, filter, slice, update, register
questions:
- q: Qual é a diferença entre append e augment?
  a: 'Append coloca as linhas de uma origem embaixo das linhas de outra. Augment é um lookup: mantém as linhas da origem esquerda e adiciona colunas da direita por uma chave.'
- q: Em um augment de oportunidades com contas, qual é a origem esquerda?
  a: Oportunidades. A origem esquerda define as linhas que você mantém, e os campos da conta são buscados na direita.
- q: Quando você precisa de um nó edgemart?
  a: Quando o dataflow precisa ler um dataset que já existe, como um feito de um arquivo CSV ou por outro dataflow.
links:
- title: 'Salesforce Ben: visão geral das transformações de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
- title: 'Trailhead: estude a camada de dados'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Ler dados**
- `sfdcDigest` lê campos de um objeto do Salesforce.
- `digest` lê um objeto sincronizado de uma conexão externa.
- `edgemart` carrega um dataset que já existe, por exemplo um CSV enviado.

**Combinar**
- `append` empilha linhas.
- `augment` busca colunas extras por uma chave. Mantenha os registros detalhados à esquerda, então oportunidades ficam à esquerda e contas à direita.

**Mudar**
- `computeExpression` cria um campo a partir de valores da mesma linha.
- `computeRelative` cria um campo a partir de outras linhas, como a anterior.
- `dim2mea` transforma uma dimensão em medida.
- `flatten` escreve uma hierarquia em uma linha.
- `filter` mantém algumas linhas, `sliceDataset` remove ou mantém colunas, e `update` substitui valores por um lookup.

**Salvar**
- `sfdcRegister` grava o resultado como um dataset.

O criador de datasets é um atalho que escreve os nós digest, augment e register para você. Se montar à mão, não esqueça o nó register. Sem ele, o trabalho é feito na memória e depois se perde.
