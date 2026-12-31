---
title: Confira o resultado de um lookup de vários valores
nav: Conferir o resultado
description: 'Abra o dataset em uma lente: uma linha por conta, soma da contagem de casos e filtro pelo número do caso. Não agrupe pelo campo multivalor.'
lang: pt
section: recipes
number: 20
slug: how-to-check-a-multi-value-lookup
icon: scan-search
permalink: "/pt/recipes/how-to-check-a-multi-value-lookup/"
video: r3jIhCy0wcw
start: 799.2
end: 1017.3
moments:
- at: 799
  label: Join, lookup e multivalor comparados
- at: 838
  label: Texto é listado, números são somados
- at: 865
  label: Uma linha para cada conta
- at: 892
  label: Some o contador
- at: 917
  label: Agrupe pelo número só para testar
- at: 966
  label: Bons e maus usos em um dashboard
questions:
- q: Como provar que um lookup de vários valores não mudou a granularidade?
  a: Compare a contagem de linhas antes e depois. Depois agrupe pelo ID da conta e confira se cada conta ainda tem uma linha.
- q: 'Em um dashboard, o que fazer com um campo multivalor: agrupar ou filtrar?'
  a: Filtrar. Escolher um número de caso acha a conta rapidamente. Agrupar pelo campo em um dashboard em uso é lento.
---
Abra o dataset em uma lente e faça três verificações.

1. **Linhas.** Conte. O número precisa ser igual ao de contas, aqui 1.001. Mais linhas significa que o join repetiu algo.
2. **Contador.** Some o contador de casos por conta. Ele mostra cinco casos para uma conta que continua com uma só linha.
3. **Lista.** Agrupe pelo número do caso uma vez, como teste. Você vê os cinco números que pertencem à conta.

O que o lookup fez depende do tipo do campo. Números foram somados. Texto virou uma lista de valores. Deixe datas de fora.

Em um dashboard de verdade, use as partes que são baratas: conte as contas, some o contador ou filtre por um número de caso para achar a conta. Não agrupe um gráfico pela lista. É lento, e cada conta aparece sob cada um dos seus casos.

Um uso típico é um campo de equipe, quando várias pessoas trabalham em um registro.
