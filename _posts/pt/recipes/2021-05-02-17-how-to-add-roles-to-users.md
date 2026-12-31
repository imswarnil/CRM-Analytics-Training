---
title: Adicione funções achatadas aos usuários
nav: Usuários com funções
description: Junte as funções achatadas ao objeto User uma vez e salve. Reaproveite esse dataset onde um registro tiver proprietário e precisar de segurança.
lang: pt
section: recipes
number: 17
slug: how-to-add-roles-to-users
icon: user-check
permalink: "/pt/recipes/how-to-add-roles-to-users/"
video: r3jIhCy0wcw
start: 280.7
end: 446.7
moments:
- at: 280
  label: Traga o objeto User
- at: 305
  label: Um usuário, uma função
- at: 333
  label: Ligue ID de função com ID de função
- at: 358
  label: Confira o resultado
- at: 383
  label: Crie uma vez para todos os datasets
questions:
- q: Que campos ligam um usuário às funções achatadas?
  a: UserRoleId em User e Id em User Role. Cada usuário tem no máximo uma função, então o lookup acha uma linha ou nenhuma.
- q: Depois de adicionar as funções achatadas, alguns usuários têm a lista vazia. É uma falha?
  a: Normalmente não. Eles podem não ter função ou ter uma no topo, sem ninguém acima. Decida quem deve ver os registros deles.
---
Uma lista de funções precisa chegar aos registros, e o caminho passa pelo proprietário.

1. Na receita com as funções achatadas, adicione o objeto **User** como entrada.
2. Junte os dois com os usuários à esquerda. Ligue o ID de função do usuário ao ID da função.
3. Use um lookup normal. Um usuário tem uma função, então não precisa da opção de vários valores.
4. Dê aos campos novos um prefixo como "Roles".
5. Grave o resultado em um dataset chamado "Users with Roles".

A partir de agora, faça lookup do proprietário de qualquer registro neste dataset e não no objeto User puro. Oportunidades, casos e tarefas recebem a lista de funções do mesmo jeito.

Faça isso antes de criar outros datasets. Adicionar depois significa editar todas as receitas.

Agende antes das receitas que o leem. Quando alguém muda de função, o acesso só acompanha depois que as duas rodarem.

O join só adiciona o campo. Quem limita as linhas é o predicado de segurança no dataset final.
