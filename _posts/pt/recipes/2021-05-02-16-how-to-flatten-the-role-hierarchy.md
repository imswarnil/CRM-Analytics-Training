---
title: Flatten da hierarquia de funções em uma receita
nav: Achatar funções
description: Use a transformação Flatten em UserRole para listar as funções acima de cada função. Veja as duas colunas novas e o efeito de incluir o próprio registro.
lang: pt
section: recipes
number: 16
slug: how-to-flatten-the-role-hierarchy
icon: network
permalink: "/pt/recipes/how-to-flatten-the-role-hierarchy/"
video: r3jIhCy0wcw
start: 32.6
end: 280.9
moments:
- at: 32
  label: De pai a caminho completo
- at: 88
  label: Carregue o objeto User Role
- at: 127
  label: Escolha Flatten
- at: 153
  label: Incluir o ID do registro ou não
- at: 178
  label: Nomeie as duas colunas novas
- at: 240
  label: O que a prévia mostra
questions:
- q: O Flatten dá duas colunas. Qual é a diferença?
  a: Hierarchy Nodes é um campo multivalor com um ID por ancestral, e é o que um predicado de segurança usa. Hierarchy Path é texto simples com barras, para pessoas lerem.
- q: O que muda se você incluir o ID do registro em uma hierarquia de funções achatada?
  a: Cada função passa a fazer parte da própria lista. Com um predicado sobre essa lista, pessoas da mesma função podem ver os registros umas das outras.
links:
- title: 'Salesforce Blogger: achate uma hierarquia de contas com receitas'
  url: https://www.salesforceblogger.com/2022/07/13/multi-level-account-hierarchy-flatten-aggregate-join-transform-and-report/
---
A função C responde a B, e B a A. O Salesforce guarda só o pai direto. A segurança precisa da cadeia toda, para A e B verem o que C possui.

1. Crie uma receita e carregue o objeto **User Role**. Você precisa de três campos: ID, nome e ID da função pai. Se ele não estiver na lista, adicione primeiro à sincronização de dados.
2. Adicione um nó Transform e selecione a coluna **ID** da função.
3. Clique em **Flatten** e escolha o ID da função pai como coluna pai.
4. Decida se o ID da própria função entra na lista.
5. Nomeie as duas colunas novas e clique em Apply.

Uma coluna é a lista multivalor. A outra é a mesma cadeia como texto, com barras. A prévia pode mostrar só um ID na lista. Leia o caminho para conferir.

Uma coluna de IDs confunde os usuários, então marque-a como campo de sistema para escondê-la.

Os mesmos passos funcionam para contas pai ou qualquer objeto que aponta para o próprio pai.
