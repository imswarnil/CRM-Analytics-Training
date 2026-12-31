---
title: Planeje um snapshot de dados e adicione a data
nav: Data do snapshot
description: Escolha entre o app modelo de snapshots e sua própria receita e marque cada linha com a data da execução para separar as cópias.
lang: pt
section: recipes
number: 13
slug: how-to-add-a-snapshot-date
icon: camera
permalink: "/pt/recipes/how-to-add-a-snapshot-date/"
video: ZjndHJc6UHs
start: 11.8
end: 216.9
moments:
- at: 11
  label: O que vamos criar aqui
- at: 28
  label: O modelo de app de snapshots
- at: 76
  label: Carregue o dataset diário
- at: 126
  label: Rode em um agendamento próprio
- at: 169
  label: Adicione a data do snapshot
questions:
- q: Quando você criaria snapshots em uma receita em vez de usar o app modelo?
  a: 'Quando precisa de controle: joins, filtros próprios, campos extras ou uma regra sua para apagar linhas antigas. Para um histórico simples de poucos campos, o modelo é mais rápido.'
- q: O dataset de origem atualiza de hora em hora. Com que frequência a receita de snapshot deve rodar?
  a: Tantas vezes quanto o negócio precisar de um ponto na tendência, muitas vezes uma por dia ou por semana. Ela tem o próprio agendamento e não segue a origem.
snippets:
- title: 'Data do snapshot (tipo de saída: data e hora)'
  lang: text
  code: 'now()

    '
---
Um dataset mostra como as coisas estão agora. Para ver como estava o pipeline no mês passado, você precisa salvar cópias com o passar do tempo.

Há dois caminhos. **O app modelo:** escolha Create, depois App, e procure o modelo de snapshot. Ele pergunta qual dataset ou objeto copiar, quais campos e por quanto tempo guardar, e também entrega um dashboard. Tente este primeiro.

**Sua própria receita:** mais trabalho, mas você decide tudo.

1. Crie uma receita que lê o dataset que você quer acompanhar.
2. Adicione um nó Transform com uma fórmula personalizada que devolve a hora da execução, `now()`. Defina o tipo de saída como data e hora.
3. Chame o campo de "Snapshot Date". Cada linha agora leva o dia em que foi copiada.

Mantenha essa receita separada da que cria o dataset. A origem pode atualizar dez vezes por dia enquanto você salva uma cópia.

Decida a frequência antes de começar. Não dá para voltar e salvar um dia perdido.
