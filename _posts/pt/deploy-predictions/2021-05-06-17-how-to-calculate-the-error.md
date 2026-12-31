---
title: Calcule o erro da previsão com Compare Tables
nav: Gráfico do erro
description: Subtraia a previsão do valor real em Compare Tables e desenhe o erro. Um formato de cone é normal, mas uma nuvem larga pede atenção.
lang: pt
section: deploy-predictions
number: 17
slug: how-to-calculate-the-error
icon: calculator
permalink: "/pt/deploy-predictions/how-to-calculate-the-error/"
video: rrJG90wzjqw
start: 841.1
end: 962.0
moments:
- at: 841
  label: Abra Compare Tables
- at: 854
  label: 'Adicione uma fórmula: A menos B'
- at: 884
  label: Esconda a coluna de previsão
- at: 896
  label: Leia a linha do zero
- at: 922
  label: Por que um cone está bem
- at: 952
  label: Quantidades grandes pedem trabalho
questions:
- q: O que é um resíduo?
  a: O valor real menos o valor previsto. Um resíduo positivo significa que o modelo chutou baixo demais; um negativo, que chutou alto demais.
- q: Quase todos os resíduos de uma cidade são positivos. O que isso diz?
  a: O modelo chuta baixo demais para essa cidade todas as vezes, então falta algo sobre ela. Procure uma coluna que falta ou pense em um modelo separado.
snippets:
- title: Erro por registro em SAQL
  lang: saql
  code: |
    q = load "DailySales_Scored";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name',
        avg('Daily_Quantity') as 'Actual',
        avg('Daily_Quantity') - avg('Predicted_Quantity') as 'Error';
    q = order q by 'Error' desc;
    q = limit q 2000;
---
O primeiro gráfico de dispersão compara dois números. É mais fácil julgar um só, o erro.

1. Na lente, abra **Compare Tables**.
2. Clique no sinal de mais e adicione uma coluna de fórmula.
3. Digite A menos B, em que A é a média real e B a prevista. Chame de Error.
4. Esconda a coluna prevista, porque o gráfico não precisa dela.
5. Volte ao gráfico de dispersão.

Agora a linha reta no zero é uma previsão perfeita. Pontos acima venderam mais que o previsto, e pontos abaixo venderam menos.

Espere um cone: estreito à esquerda, mais largo à direita. Um erro de 20 em uma venda de 200 é 10%. Os mesmos 10% em uma venda de 400 são 40. Então vendas maiores podem ter erros maiores em peças.

Vira um problema quando a nuvem abre muito mais rápido que isso. No exemplo, isso acontece com quantidades grandes, então o modelo precisa de mais uma rodada antes de os usuários confiarem nele.
