---
title: Inner join e linhas duplicadas em uma receita
nav: Duplicadas no inner join
description: Duas oportunidades e dois casos na mesma conta viram quatro linhas. Siga um exemplo pequeno que mostra como um inner join repete registros.
lang: pt
section: datasets
number: 14
slug: how-an-inner-join-works
icon: circle-dot
permalink: "/pt/datasets/how-an-inner-join-works/"
video: y75FIZalPHU
start: 868.4
end: 1202.5
moments:
- at: 868
  label: Três pequenas tabelas de exemplo
- at: 934
  label: Contas e casos
- at: 1006
  label: Inner join de oportunidades e casos
- at: 1061
  label: Dois vezes dois dá quatro
- at: 1131
  label: A linha única se perde
questions:
- q: O que um inner join devolve?
  a: Só linhas cuja chave existe dos dois lados, com uma linha de resultado para cada par correspondente. Linhas sem par em qualquer lado são descartadas.
- q: Uma conta tem 3 oportunidades e 4 casos. Quantas linhas um inner join por AccountId dá para ela?
  a: Doze, porque cada oportunidade é pareada com cada caso. O valor de cada oportunidade é então contado quatro vezes em uma soma.
---
Tabelas pequenas deixam os joins fáceis de seguir. Pegue quatro oportunidades: duas na conta 1, uma na conta 2 e uma sem conta. Pegue três casos: dois na conta 1 e um na conta 3.

Agora faça um inner join de oportunidades com casos pela conta. Só a conta 1 está dos dois lados, então só os registros dela sobrevivem. Mas o resultado tem quatro linhas, não duas:

- oportunidade 1 com caso 1
- oportunidade 1 com caso 2
- oportunidade 2 com caso 1
- oportunidade 2 com caso 2

Cada oportunidade aparece duas vezes, e cada caso também. Some o valor e você tem o dobro do real. Conte as linhas e não tem nem o número de oportunidades nem o de casos.

O join fez o que devia. Ele cria uma linha para cada par correspondente, e a conta não é única em nenhum dos lados.

Antes de juntar, pergunte se a chave se repete dos dois lados. Se sim, espere linhas multiplicadas.
