---
title: Ação de dashboard que lista vários registros
description: Clique no nome de uma conta e escolha uma das oportunidades dela. Os campos de exibição diferenciam os registros. Salve, atualize o dashboard e teste.
lang: pt
section: dashboard-actions
number: 3
slug: how-to-list-several-records
nav: Escolher entre vários
icon: list
permalink: "/pt/dashboard-actions/how-to-list-several-records/"
video: vr5qqwdUbac
start: 282.7
end: 476.9
moments:
- at: 282
  label: De uma conta para as oportunidades
- at: 312
  label: Mesma regra do ID, mais campos
- at: 341
  label: Salve e atualize a página
- at: 356
  label: Teste o menu da oportunidade
- at: 402
  label: Um resultado ou vários
questions:
- q: Para que servem os campos de exibição em uma ação?
  a: Quando um valor corresponde a vários registros, o usuário recebe uma lista para escolher. Os campos de exibição são as colunas dessa lista, então escolha os que diferenciam os registros, como nome e proprietário.
- q: Você salvou uma ação, mas o dashboard não mostra o menu. O que você tenta?
  a: Recarregue o dashboard, porque ele ainda tem as configurações antigas do dataset. Depois confira se o widget usa aquele dataset e campo e se você está no modo de visualização.
---
Uma ação não precisa abrir o registro em que se clicou. Aqui, um clique no nome de uma conta leva às **oportunidades** dessa conta.

1. Em **Configure Actions**, adicione o campo Account Name.
2. Escolha Opportunity como objeto e Opportunity ID como ID do registro. O ID sempre pertence ao objeto que você quer abrir, não ao campo em que se clicou.
3. Adicione três campos de exibição: nome da conta, nome da oportunidade e proprietário.
4. Permita abrir o registro e as ações rápidas e salve.
5. Feche o dataset e atualize o dashboard, ou você não vai ver a mudança.

Agora teste os dois casos. Uma conta com uma oportunidade abre direto, sem lista. Uma conta com duas mostra uma pequena janela com seus campos de exibição, e o usuário escolhe uma.

Se você mostrar só o nome da conta ali, todas as linhas ficam iguais e ninguém consegue escolher.

O mesmo menu executa ações rápidas, como criar um caso.
