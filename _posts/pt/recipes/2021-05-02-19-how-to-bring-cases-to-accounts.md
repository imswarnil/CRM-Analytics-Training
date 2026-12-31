---
title: Leve números e contagem de casos para as contas
nav: Casos nas contas
description: Adicione um contador 1 a cada caso e use Lookup Multiple Values. Cada conta mantém uma linha e recebe a lista de casos e a contagem total.
lang: pt
section: recipes
number: 19
slug: how-to-bring-cases-to-accounts
icon: list-tree
permalink: "/pt/recipes/how-to-bring-cases-to-accounts/"
video: r3jIhCy0wcw
start: 556.4
end: 803.6
moments:
- at: 556
  label: Casos no nível da conta
- at: 586
  label: Por que um join repete contas
- at: 640
  label: Adicione um contador a cada caso
- at: 682
  label: Conecte os casos às contas
- at: 711
  label: Escolha Lookup Multiple Values
- at: 725
  label: Remova campos desnecessários
questions:
- q: Onde você configura um lookup multivalor em uma receita?
  a: No nó Join. Escolha o tipo Lookup e depois selecione Lookup Multiple Values.
- q: Você só precisa do número de casos por conta. Um lookup multivalor é o melhor jeito?
  a: Não. Agregue os casos por conta e faça lookup da contagem, o que é mais leve. Use vários valores quando também precisar da lista, por exemplo para filtrar contas pelo número do caso.
snippets:
- title: 'Case Counter (tipo de saída: número)'
  lang: text
  code: '1

    '
---
Você quer uma linha para cada conta e, nessa linha, os casos dela. Um join dá duas linhas para uma conta com dois casos. Um lookup simples mantém uma linha, mas traz um caso. Um lookup de vários valores mantém a linha e traz os dois.

1. Carregue contas e casos.
2. Nos casos, adicione uma fórmula que devolve 1 em cada linha. Chame de "Case Counter". É um número de um dígito.
3. Remova todo campo de caso que não precisar. Mantenha o ID da conta, o número do caso e o contador.
4. Junte os casos às contas, com as contas à esquerda. Escolha **Lookup** e faça a correspondência pelo ID da conta.
5. Selecione **Lookup Multiple Values** e defina o prefixo "Cases".
6. Adicione um nó de saída, salve e execute.

O contador existe porque esse lookup soma números. Cinco casos com 1 dão 5.

O passo 3 é o que as pessoas pulam. Esse lookup é pesado, e cada campo a mais o deixa mais lento.
