---
title: O que é multicolinearidade? Um exemplo com dados de vendas
nav: Multicolinearidade
description: Cada executivo de conta trabalha em uma região, então as duas colunas contam a mesma história. Veja como uma lente mostra isso e o efeito no modelo.
lang: pt
section: advanced-models
number: 6
slug: what-is-multicollinearity
icon: copy
permalink: "/pt/advanced-models/what-is-multicollinearity/"
video: OIrIw3kVJ9c
start: 719.9
end: 884.2
moments:
- at: 719
  label: Um insight novo e forte
- at: 763
  label: Por que uma executiva vai tão bem
- at: 811
  label: A pista dos 100%
- at: 824
  label: Confira com uma lente
- at: 849
  label: O problema tem um nome
questions:
- q: O que é multicolinearidade?
  a: Duas ou mais colunas de entrada carregam quase a mesma informação. O modelo não sabe qual delas merece o efeito, então os coeficientes individuais ficam instáveis, mesmo que a previsão continue boa.
- q: Como você a encontra antes de treinar um modelo?
  a: Agrupe uma lente pelas duas colunas. Se cada valor de uma aparece com só um valor da outra, elas se sobrepõem. Para números, veja a correlação.
snippets:
- title: Cada executivo vende em uma só região?
  lang: saql
  code: |
    q = load "Opportunities_Appended";
    q = group q by ('Account_Executive', 'Region');
    q = foreach q generate 'Account_Executive' as 'Account_Executive', 'Region' as 'Region', count() as 'Deals';
    q = order q by ('Account_Executive' asc, 'Deals' desc);
    q = limit q 2000;
---
A história nova tem um belo gráfico de executivos de conta. Quem tem mais negócios também está acima da média, e uma delas, McKenzie, é 12% melhor que o resto. O gráfico why dela diz que é quase só ela mesma.

Aí aparece uma pista. A Alemanha é 18% de todas as linhas, mas 100% das linhas de McKenzie. Ela só vende lá.

Para ver se isso vale para todos, monte uma lente:

1. Abra o dataset no Analytics Studio.
2. Faça um gráfico de barras agrupado por executivo de conta.
3. Adicione a região como segundo grupo.

Cada pessoa tem uma região. Uma região tem várias pessoas. Então a pessoa já diz a região, e as duas colunas estão disputando para explicar as mesmas vitórias. Por isso o efeito da Alemanha mudou tanto.

Fique com uma. Região é melhor para um plano por mercado. Executivo de conta é melhor para coaching, mas envelhece mal quando as pessoas mudam de cargo.
