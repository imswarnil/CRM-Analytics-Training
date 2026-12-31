---
title: Ordene estágios do seu jeito com uma receita
nav: Ordem personalizada
description: Os gráficos ordenam nomes de estágio de A a Z. Coloque um número antes de cada um com um case, e os funis seguem seu processo de vendas.
lang: pt
section: recipes
number: 8
slug: how-to-sort-stages-in-your-own-order
icon: list-ordered
permalink: "/pt/recipes/how-to-sort-stages-in-your-own-order/"
video: RwAjt3m4uBU
start: 1431.8
end: 1592.2
moments:
- at: 1431
  label: Por que A a Z é errado para estágios
- at: 1465
  label: Abra uma fórmula personalizada
- at: 1479
  label: Escreva uma linha para cada estágio
- at: 1529
  label: O else pega os outros estágios
- at: 1569
  label: Confira a coluna nova
questions:
- q: Como mostrar estágios de vendas na ordem do processo em um gráfico?
  a: Crie um campo na receita que coloca um número antes de cada nome de estágio e depois agrupe e ordene por esse campo.
- q: Por que escrever 01 e não 1 antes do nome do estágio?
  a: O campo é texto, então ordena caractere por caractere. Com dez ou mais valores, "10" viria antes de "2". Dois dígitos evitam isso.
snippets:
- title: Estágios com um número na frente
  lang: text
  code: |
    case
      when StageName = 'Prospecting' then '01 - Prospecting'
      when StageName = 'Qualification' then '02 - Qualification'
      when StageName = 'Closed Won' then '03 - Closed Won'
      else '99 - Not mapped'
    end
---
Um funil deve ir do primeiro estágio ao último. Um gráfico não conhece seu processo de vendas, então ordena por letra ou por tamanho.

A solução é um campo de texto novo com a posição na frente do nome: "01 - Prospecting", "02 - Qualification" e assim por diante. Ordenar esse campo de A a Z dá a ordem certa em todo lugar.

1. Selecione a coluna de estágio e abra **Custom Formula**.
2. Escreva um `case` com um `when` para cada estágio. Use o nome de API do campo, `StageName`, não o rótulo.
3. Adicione um `else` para tudo o que não listou.
4. Defina o tipo de saída como texto, dê um nome ao campo e clique em Apply.

Copie os nomes dos estágios do Setup do Salesforce. Uma letra diferente manda as linhas para o `else`.

O ponto fraco é a manutenção. Se alguém adicionar um estágio no ano que vem, ele cai em "Other" até você editar a receita. Coloque um rótulo claro ali, como "99 - Not mapped", para a falha ficar fácil de ver.
