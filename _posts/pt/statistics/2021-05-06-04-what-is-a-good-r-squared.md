---
title: Qual é um bom valor de R ao quadrado em dados de negócio?
nav: O que é um bom R²?
description: Uma coluna de texto como a cidade também tem R², e 19% pode ser útil. Saiba por que limites de livro não servem e por que as barras seguem a contagem.
lang: pt
section: statistics
number: 4
slug: what-is-a-good-r-squared
icon: gauge
permalink: "/pt/statistics/what-is-a-good-r-squared/"
video: HqbInfF2-18
start: 537.2
end: 647.1
moments:
- at: 537
  label: Transforme a cidade em verdadeiro e falso
- at: 561
  label: Esqueça os limites dos livros
- at: 586
  label: Como são valores diferentes
- at: 611
  label: Por que 19% ainda ajuda
questions:
- q: Como uma coluna de texto pode ser usada em uma regressão?
  a: Ela vira flags, uma para cada valor, com 1 para verdadeiro e 0 para falso. Isso se chama codificação one-hot ou dummy.
- q: Vale a pena implantar um modelo com R² de 0,25?
  a: Pode valer. Compare com como as decisões são tomadas hoje. Se as pessoas chutam, um modelo que tira um quarto do erro ao quadrado é um ganho real.
links:
- title: 'Einstein Discovery: quão bom é o meu modelo de verdade?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
A cidade é texto, então como pode ter um R²? O Einstein Discovery transforma cada cidade em uma flag de verdadeiro ou falso, guardada como 1 ou 0. Depois disso o cálculo é o mesmo que com números.

Muitos cursos ensinam limites fixos: acima de 60% é bom, abaixo de 30% é ruim. Esqueça isso para dados de negócio. Um laboratório controla as condições. Uma loja não controla o clima, as notícias ou o humor do cliente.

O vídeo mostra gráficos com valores cada vez menores. Em 80%, os pontos ficam perto da linha. Em 19%, você quase não veria uma linha se ninguém desenhasse. Mesmo assim, em 19% a coluna tirou 19% do erro ao quadrado, e isso pode bastar para decisões melhores.

Quando pessoas fazem a escolha, valores baixos são normais. A cidade com 35,3% é um resultado forte aqui.

Tenha mais cuidado no outro extremo. Se uma coluna explicar 95% ou mais, confira se ela não é outra forma do resultado, como receita quando você prevê quantidade.
