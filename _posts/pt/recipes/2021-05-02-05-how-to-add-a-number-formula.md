---
title: Adicione uma fórmula numérica e esconda colunas
nav: Fórmula numérica
description: Subtraia um valor de outro com uma fórmula personalizada, defina precisão e escala e use a aba Columns para esconder campos sem uso no dataset.
lang: pt
section: recipes
number: 5
slug: how-to-add-a-number-formula
icon: calculator
permalink: "/pt/recipes/how-to-add-a-number-formula/"
video: RwAjt3m4uBU
start: 935.3
end: 1117.7
moments:
- at: 935
  label: Os dois valores a comparar
- at: 953
  label: Escreva a fórmula personalizada
- at: 989
  label: Escolha a precisão
- at: 1030
  label: Escala e valor padrão
- at: 1068
  label: Esconda e mostre campos em Columns
questions:
- q: Amount menos InvoiceAmount está vazio em algumas linhas. Qual é o motivo?
  a: Um dos dois campos é nulo, por exemplo porque o lookup não achou correspondência. Um cálculo com nulo devolve nulo, então troque os nulos antes, se zero for o valor certo.
- q: Como descobrir de onde vem um campo em uma receita?
  a: Abra a aba Columns do nó. Ela lista cada campo com a origem, o que ajuda quando duas entradas têm nomes parecidos.
links:
- title: 'Salesforce Blogger: boas práticas da plataforma de dados do CRM Analytics'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
O lookup colocou dois valores em cada linha: o do Salesforce e o do arquivo de faturas. Agora você quer a diferença.

1. Selecione a coluna de valor e abra **Custom Formula**.
2. Comece a digitar um nome de campo e escolha nas sugestões. Subtraia o valor externo.
3. Defina o tipo de saída como número.
4. Defina a **precision** (precisão), o total de dígitos, e a **scale** (escala), os dígitos depois da vírgula.
5. Dê um nome ao campo e clique em Apply.

Escolha uma precisão realista. Em centenas de milhões de linhas, dígitos a mais custam espaço. Poucos demais é pior, porque um número grande não cabe mais. Pense no maior valor que você poderia ter e dê um pouco de folga.

A aba **Columns** lista todos os campos e de onde vieram. Esconda os que nenhum dashboard vai usar. Eles saem do dataset final, mas você pode mostrá-los de novo quando quiser.
