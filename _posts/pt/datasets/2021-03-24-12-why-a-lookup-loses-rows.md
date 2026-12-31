---
title: Por que um lookup perde linhas
nav: Lookup na direção errada
description: Um lookup devolve só uma correspondência. Veja por que ir de contas para oportunidades perde registros e quais outras opções trazem todos.
lang: pt
section: datasets
number: 12
slug: why-a-lookup-loses-rows
icon: arrow-up-right
permalink: "/pt/datasets/why-a-lookup-loses-rows/"
video: y75FIZalPHU
start: 423.3
end: 659.8
moments:
- at: 423
  label: Contas que precisam das oportunidades
- at: 473
  label: O resultado que você esperaria
- at: 517
  label: O que o lookup devolve
- at: 570
  label: A regra a seguir
- at: 615
  label: Outras formas de resolver
questions:
- q: Você faz lookup de Account para Opportunity e o valor total vem baixo demais. Por quê?
  a: O lookup traz uma oportunidade por conta e deixa o resto de fora. Comece em Opportunity ou agrupe as oportunidades por conta antes de juntá-las.
- q: Como mostrar o valor total das oportunidades em um dataset de contas?
  a: Em uma receita, agregue as oportunidades por AccountId primeiro. O resultado tem uma linha por conta, então um lookup a partir de Account acha exatamente uma correspondência.
---
Suponha que você tem uma lista de contas e alguém quer as oportunidades delas ao lado. Um lookup de conta para oportunidade parece certo e roda sem erro. O resultado está errado.

Um lookup devolve um único registro correspondente. Uma conta com uma oportunidade fica bem. Uma com três recebe uma delas, e as outras duas somem sem aviso. Uma conta sem nenhuma continua na lista com campos vazios.

Então siga esta regra: faça lookup do objeto detalhado para o pai. Oportunidade para conta funciona, porque há uma conta para achar. Conta para oportunidade não.

Se você realmente precisa do outro sentido, há escolhas:

- Agregue as oportunidades por conta e depois faça lookup dos totais.
- Use um lookup de vários valores quando precisar de uma lista de valores.
- Mantenha dois datasets e conecte-os no dashboard, ou combine-os em uma consulta SAQL.

Compare o total antes e depois de um lookup. Essa única verificação pega esse erro.
