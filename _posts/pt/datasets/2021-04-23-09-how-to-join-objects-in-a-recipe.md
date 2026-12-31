---
title: Junte objetos em uma receita e salve o dataset
nav: Juntar e salvar
description: Ligue Opportunity a Account e User em uma receita, corrija a chave de join errada que ela sugere e adicione o nó de saída que cria o dataset.
lang: pt
section: datasets
number: 9
slug: how-to-join-objects-in-a-recipe
icon: combine
permalink: "/pt/datasets/how-to-join-objects-in-a-recipe/"
video: "-0mp2mUjyVI"
start: 1883.9
end: 2336.2
moments:
- at: 1883
  label: Arraste Account sobre Opportunity
- at: 1922
  label: Escolha o tipo de join
- at: 1951
  label: Confira chaves e prefixos
- at: 2035
  label: Corrija a chave errada de User
- at: 2090
  label: Adicione o nó de saída
- at: 2155
  label: Salve e execute
- at: 2273
  label: Criador e receita comparados
questions:
- q: Uma receita roda sem erros, mas não cria dataset. O que falta?
  a: Um nó de saída (output). Os passos só preparam dados dentro da receita até um nó de saída gravá-los em um dataset ou em uma conexão de saída.
- q: Quais chaves ligam Opportunity ao proprietário?
  a: OwnerId em Opportunity e Id em User. Confira você mesmo, porque uma chave sugerida pode estar errada mesmo quando a prévia mostra linhas.
- q: Por que os campos ganham um prefixo como Account depois de um join?
  a: Dois objetos muitas vezes têm nomes de campo iguais, como Id e Name. O prefixo os separa e mostra de onde veio o campo.
---
Mantenha Opportunity como base, porque uma linha deve continuar sendo uma oportunidade.

1. Arraste Opportunity e Account juntos na tela e escolha juntar. Opportunity precisa ser o lado esquerdo.
2. Defina o tipo de join como **Lookup**. Ele adiciona campos da conta sem adicionar linhas.
3. Confira as chaves: `AccountId` à esquerda, `Id` à direita. Aplique.
4. Adicione User ao resultado do mesmo jeito, com `OwnerId` à esquerda.
5. Adicione um nó **Output**, dê um nome ao dataset, escolha o app e aplique.
6. Salve e execute a receita.

Leia as chaves sugeridas todas as vezes. No vídeo, a receita liga o ID da própria oportunidade ao ID do usuário, o que nunca pode estar certo. Nada impede você de salvar isso; as colunas do proprietário simplesmente ficariam vazias.

Campos do lado direito ganham um prefixo, para os nomes não se chocarem. Esconder uma coluna na prévia é diferente de removê-la do resultado.

Sem um nó de saída, todo esse trabalho fica dentro da receita.
