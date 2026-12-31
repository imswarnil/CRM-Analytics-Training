---
title: Porcentagem do total da conta com um nó Aggregate
nav: Porcentagem do total
description: Some oportunidades por conta com um nó Aggregate, traga o total a cada linha com um lookup e calcule a parte de cada negócio na conta.
lang: pt
section: recipes
number: 10
slug: how-to-calculate-percent-of-total
icon: percent
permalink: "/pt/recipes/how-to-calculate-percent-of-total/"
video: spvKiA4n-w4
start: 174.3
end: 546.0
moments:
- at: 174
  label: O total que você quer em cada linha
- at: 213
  label: Agregue o valor por conta
- at: 251
  label: Carregue o dataset uma segunda vez
- at: 289
  label: Traga o total com um lookup
- at: 369
  label: Calcule a porcentagem
- at: 496
  label: Outros usos para dados agregados
questions:
- q: Por que um lookup é seguro depois de um nó Aggregate?
  a: O agregado tem exatamente uma linha por grupo. O lookup acha uma correspondência, então nenhuma linha se perde ou se repete.
- q: Quando você daria a um dashboard um dataset agregado?
  a: Quando os usuários podem ver o total de uma equipe, mas não os negócios por trás, ou quando os detalhes não são necessários e menos linhas deixam as consultas mais rápidas.
---
Uma conta tem três negócios de 50, 100 e 50. Ao lado de cada negócio, você quer o total da conta, 200, para mostrar 25, 50 e 25 por cento.

1. Carregue o dataset de oportunidades e adicione um nó **Aggregate**. Some o valor e agrupe as linhas pelo ID da conta.
2. Carregue o mesmo dataset de novo como segunda entrada. Esta mantém todos os negócios.
3. Junte os dois com os negócios à esquerda. Use um lookup pelo ID da conta e um prefixo para o total.
4. Adicione uma fórmula: valor dividido pelo total, vezes 100.
5. Adicione um nó de saída e execute a receita.

Agrupe pelo ID e não pelo nome. Duas contas chamadas "Acme" dividiriam um só total.

Renomeie o total assim que puder. "Sum of Amount" não diz nada sobre o nível a que pertence.

O total da conta agora se repete em cada negócio, então somar essa coluna dá muito mais que o certo. Esconda-a do dataset se só a porcentagem for necessária.
