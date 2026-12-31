---
title: 'Campos multivalor na receita: como mudam contagens'
nav: Campos multivalor
description: Uma multi-select picklist pode contar como um texto longo ou como valores separados. Veja a diferença e por que as sincronizadas já vêm prontas.
lang: pt
section: recipes
number: 18
slug: how-multi-value-fields-change-counts
icon: list-checks
permalink: "/pt/recipes/how-multi-value-fields-change-counts/"
video: r3jIhCy0wcw
start: 446.5
end: 556.6
moments:
- at: 446
  label: Dois usos de multivalor
- at: 471
  label: Três registros com cores
- at: 498
  label: Contados como valores separados
- at: 511
  label: Contados como um texto
- at: 535
  label: Reconhecidos pela sincronização
questions:
- q: Três registros têm Black, Black;White e Black;White;Red. O que mostra uma contagem por cor em um campo multivalor?
  a: Black 3, White 2 e Red 1. A soma é seis, embora haja três registros, porque cada registro conta uma vez para cada valor que tem.
- q: Dá para usar um campo multivalor em uma fórmula de receita?
  a: Só com as funções de multivalor, como size para contar os valores ou array_join para transformá-los em texto. A maioria das outras transformações não aceita esses campos.
---
"Multivalor" significa duas coisas diferentes em receitas.

A primeira é um **campo** que guarda vários valores, como uma multi-select picklist. A segunda é um **lookup** que devolve várias correspondências. Esta parte é sobre o campo.

Pegue três produtos: um preto, um preto e branco e um preto, branco e vermelho.

- Lido como campo multivalor, preto aparece três vezes, branco duas e vermelho uma. O CRM Analytics sabe que são cores separadas.
- Lido como texto simples, você tem três grupos com um registro cada, porque cada combinação é um valor próprio.

O primeiro resultado responde "quantos produtos existem em preto?". O segundo quase nunca ajuda.

Para uma multi-select picklist em um objeto sincronizado do Salesforce, a sincronização deve reconhecer o tipo, e você não precisa configurar nada. Em um dataflow, dá para definir no nó digest.

Avise seus usuários que as barras de um gráfico assim somam mais que o número de registros. Está certo, mas parece errado à primeira vista.
