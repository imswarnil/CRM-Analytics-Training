---
title: Rotule uma mudança como alta ou queda em uma receita
nav: Subiu ou caiu
description: Compare um valor com a linha anterior, rotule a mudança como Up, Down ou No change e trate a primeira linha, que não tem com o que comparar.
lang: pt
section: recipes
number: 12
slug: how-to-label-a-change-up-or-down
icon: trending-up
permalink: "/pt/recipes/how-to-label-a-change-up-or-down/"
video: spvKiA4n-w4
start: 926.1
end: 1136.2
moments:
- at: 926
  label: Diferença em relação à linha anterior
- at: 966
  label: Um case para alta ou queda
- at: 1019
  label: Corrija o erro no nome do campo
- at: 1032
  label: Nulos recebem o rótulo errado
- at: 1044
  label: Teste o nulo primeiro
- at: 1081
  label: Adicione a saída e execute
questions:
- q: Por que o teste de nulo precisa vir primeiro em um case?
  a: A primeira condição verdadeira vence, e uma comparação com nulo nunca é verdadeira. Sem o teste, essas linhas caem no else e recebem um rótulo incorreto.
- q: Como achar oportunidades cujo valor caiu desde o último snapshot?
  a: Compare cada valor com o lag do valor, particionado por oportunidade e ordenado por data. Salve o resultado como um campo e filtre por ele.
snippets:
- title: Rotular a mudança (Multiple row formula ligado)
  lang: text
  code: |
    case
      when lag(Amount) is null then 'N/A'
      when current(Amount) > lag(Amount) then 'Up'
      when current(Amount) < lag(Amount) then 'Down'
      else 'No change'
    end
---
Depois que dá para ler a linha anterior, você pode dizer o que aconteceu: o valor subiu ou caiu?

Use de novo uma **Multiple row formula**, com a mesma partição e ordem. Escreva um `case` com estes testes, nesta ordem:

1. Sem linha anterior: "N/A".
2. Valor atual maior: "Up".
3. Valor atual menor: "Down".
4. Qualquer outra coisa: "No change".

O teste de nulo precisa vir primeiro. O vídeo o deixa de fora no começo, e a primeira linha de cada negócio ganha um rótulo mesmo sem nada para comparar.

Cuidado também com a direção. A fórmula na tela faz o valor anterior menos o atual. Se der abaixo de zero, o valor **subiu**, mas o vídeo rotula como queda. Comparar os dois valores diretamente, como no trecho de código, é mais difícil de errar.

Nomes de campos em fórmulas diferenciam maiúsculas aqui, então "amount" no lugar de "Amount" deu erro. Escolha o nome na lista.

Confira três linhas à mão antes de executar.
