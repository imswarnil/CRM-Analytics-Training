---
title: Junte dois datasets em uma receita com um lookup
nav: Lookup de datasets
description: Carregue dois datasets como entradas, arraste um sobre o outro e escolha Lookup. Saiba qual lado vai à esquerda, qual chave usar e para que o prefixo.
lang: pt
section: recipes
number: 2
slug: how-to-join-two-datasets
icon: combine
permalink: "/pt/recipes/how-to-join-two-datasets/"
video: RwAjt3m4uBU
start: 139.5
end: 341.9
moments:
- at: 139
  label: Duas formas de abrir uma receita nova
- at: 190
  label: Escolha os dois datasets
- at: 243
  label: Decida qual lado fica à esquerda
- at: 292
  label: Ligue os campos-chave
- at: 304
  label: Prefixo e lookup simples
questions:
- q: Em um lookup de receita, qual entrada deve ficar à esquerda?
  a: Aquela cujas linhas você quer manter, porque o lookup adiciona colunas a ela. Toda linha da esquerda fica, mesmo que nada corresponda.
- q: Por que é arriscado fazer a correspondência por nome em um join?
  a: Nomes se repetem, mudam e têm diferenças de grafia. Um ID de registro é único e estável, então use-o sempre que os dois lados o tiverem.
links:
- title: 'Trailhead: prepare seus dados'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Você tem oportunidades com proprietário e conta em um dataset e valores de um arquivo CSV em outro. Uma receita pode colocá-los em uma linha.

1. No Data Manager, crie uma receita nova e adicione os dois datasets como dados de entrada. Se vários tiverem nomes parecidos, confira a data antes de escolher.
2. Coloque o dataset principal à esquerda. Aqui são as oportunidades.
3. Arraste da segunda entrada para a primeira e solte em **Join**.
4. Mantenha o tipo **Lookup**.
5. Escolha o campo correspondente de cada lado.
6. Digite um prefixo, como "External", para os campos que vêm da direita. Clique em Apply.

O exercício usa o nome da oportunidade porque o arquivo não tem ID. Em um projeto real, peça o ID do registro no arquivo. Dois negócios com o mesmo nome receberiam o mesmo valor externo.

Bons nomes de dataset poupam tempo aqui. "Opportunities v2 final" não diz nada à próxima pessoa.
