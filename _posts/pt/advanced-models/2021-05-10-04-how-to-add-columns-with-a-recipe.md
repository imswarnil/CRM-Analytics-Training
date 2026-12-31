---
title: Adicione colunas com uma receita para uma nova história
nav: Colunas com receita
description: Junte três colunas extras ao dataset de oportunidades com uma receita, execute e crie uma segunda história do Einstein Discovery com o resultado.
lang: pt
section: advanced-models
number: 4
slug: how-to-add-columns-with-a-recipe
icon: table-properties
permalink: "/pt/advanced-models/how-to-add-columns-with-a-recipe/"
video: OIrIw3kVJ9c
start: 502.9
end: 604.7
moments:
- at: 502
  label: Por que adicionar mais colunas
- at: 521
  label: Comece uma receita
- at: 547
  label: Junte o segundo dataset
- at: 566
  label: Remova o ID duplicado e execute
- at: 595
  label: Crie a segunda história
questions:
- q: Qual join você usaria para adicionar colunas sem perder linhas?
  a: Um Lookup ou um Left Join a partir do dataset principal, com correspondência por uma chave única. O Lookup devolve uma linha correspondente, então a quantidade de linhas continua igual.
- q: Por que uma coluna de ID deve ficar fora de um modelo?
  a: Ela é diferente em cada linha, então não há padrão para aprender. Só deixa a execução lenta e pode enganar o modelo.
links:
- title: 'Trailhead: crie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
A primeira história está boa, mas algumas colunas úteis estão em outro dataset: executivo de conta, participação de consultoria de gestão e um código chamado VCode. Uma receita pode juntar tudo.

1. Crie uma receita a partir do dataset de oportunidades e dê um nome claro.
2. Adicione o segundo dataset e faça a correspondência pelo ID da oportunidade.
3. Escolha as três colunas novas.
4. Desmarque o segundo ID de oportunidade, porque você já tem um.
5. Execute a receita e acompanhe o andamento no Data Manager.
6. Abra o dataset novo no Analytics Studio e crie uma história a partir dele.

Confira o objetivo de novo. A ferramenta sugere Amount todas as vezes, então você precisa escolher **Is Won: true** mais uma vez. Se esquecer, vai receber uma história completa sobre a pergunta errada.

O editor de receitas hoje tem outra aparência. Você adiciona um nó Join e escolhe o tipo de join. Compare a quantidade de linhas antes e depois: se aumentou, a chave não é única no segundo dataset.
