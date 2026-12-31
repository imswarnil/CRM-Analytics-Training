---
title: 'XMD na prática: compare tables e migração'
nav: Formatos e como movê-los
description: Por que um formato no XMD pode não chegar a uma compare table e como levar rótulos, cores e formatos ao mover um dataset para outra org.
lang: pt
section: xmd
number: 2
slug: when-to-use-xmd
icon: file-up
permalink: "/pt/xmd/when-to-use-xmd/"
video: JVyC97f0FKE
start: 61.9
end: 121.9
moments:
- at: 61
  label: Um formato que é ignorado
- at: 82
  label: A compare table vence
- at: 94
  label: Leve o arquivo para a org nova
- at: 106
  label: Confira as release notes
questions:
- q: Você definiu um formato de porcentagem no XMD, mas a compare table mostra outra coisa. Por quê?
  a: A coluna de uma compare table tem um formato próprio, e é ele que vale. Mude na compare table.
- q: Rótulos e cores sumiram depois que você implantou os recursos de um dataset na produção. O que você faz?
  a: Baixe o XMD do dataset de origem e envie para o dataset na produção, ou defina pela API. Confira de novo depois da próxima execução do dataflow.
- q: Por que a Metadata API pode devolver um arquivo XMD vazio?
  a: Porque o XMD foi mudado pela interface ou pela REST API. Uma recuperação só devolve o conteúdo se o arquivo foi implantado por último com a Metadata API.
links:
- title: 'Salesforce Developers: considerações de empacotamento para XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
Dois casos em que o XMD surpreende as pessoas.

**Um formato que não faz nada.** Você adiciona uma coluna calculada como `POP` a uma compare table e depois define um formato para `POP` no XMD. A tabela não muda. Uma coluna em uma compare table tem o próprio menu de formato, e essa escolha vence. Defina ali. Use o XMD para formatos que devem valer em todo o resto.

**Um dataset em uma org nova.** Linhas não são implantadas. Você roda a receita ou o dataflow lá, e o dataset pode chegar sem seus rótulos e cores. Change sets podem ajudar, mas confira o resultado:

1. Baixe o XMD pela página de edição do dataset antigo.
2. Envie pela página de edição do novo.
3. Abra um gráfico e veja rótulos, cores e formatos de número.

Os nomes dos campos precisam ser iguais nos dois datasets.

Não conte com uma recuperação de metadados como backup. Se as configurações foram feitas na tela, o arquivo que ela devolve pode vir vazio. Guarde uma cópia.
