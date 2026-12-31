---
title: 'Granularidade do dataset: o que uma linha representa'
nav: Granularidade
description: A granularidade é o que uma linha do dataset representa. Aprenda a escolhê-la, mantê-la com lookups e testá-la comparando duas contagens.
lang: pt
section: datasets
number: 11
slug: what-one-row-stands-for
icon: scan-search
permalink: "/pt/datasets/what-one-row-stands-for/"
video: y75FIZalPHU
start: 97.7
end: 419.8
moments:
- at: 97
  label: Sobre o que é o dataset
- at: 164
  label: Uma linha, uma oportunidade
- at: 204
  label: 1.000 linhas entram, 1.000 saem
- at: 286
  label: Ache a granularidade de um dataset
- at: 350
  label: Confira em uma lente
questions:
- q: O que é a granularidade de um dataset?
  a: É o que uma linha representa, por exemplo uma oportunidade ou um produto de oportunidade. Ela decide em quais contagens e somas você pode confiar.
- q: Você recebe um dataset sem documentação. Como descobre a granularidade?
  a: Compare a contagem de linhas com a contagem única do ID que você suspeita. Se forem iguais e nenhum ID estiver vazio, esse ID é a granularidade. Se há mais linhas que IDs, linhas se repetem.
snippets:
- title: Comparar linhas com IDs únicos de oportunidade
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by all;
    q = foreach q generate count() as 'Rows', unique('Id') as 'Unique_Ids';
---
A granularidade responde a uma pergunta: o que é uma linha aqui? Em um dataset de oportunidades, é uma oportunidade. Em um dataset de casos, é um caso.

Você define a granularidade quando escolhe o objeto raiz. Lookups a mantêm. Se entram 1.000 oportunidades e você faz lookup da conta e do proprietário, saem 1.000 linhas, só que mais largas. Adicione os campos pai que vai precisar para ligar datasets depois.

Quando alguém entregar a você um dataset sem anotações, teste:

1. Abra em uma lente e leia a contagem de linhas.
2. Mude a medida para a contagem única do ID que você suspeita.
3. Compare os dois números.

Se os dois dizem 674, cada linha é uma oportunidade separada e a soma do valor é segura para relatar. Se há mais linhas que IDs, algumas oportunidades aparecem mais de uma vez e a soma está alta demais.

Escreva a granularidade na descrição do dataset. É a primeira coisa que a próxima pessoa vai perguntar.
