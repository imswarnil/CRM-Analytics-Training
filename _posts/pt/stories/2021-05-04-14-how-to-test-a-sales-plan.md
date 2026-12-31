---
title: Teste um plano de vendas na página Predictions
nav: Testar um plano
description: Informe cidade, mês e produto na página Predictions, marque o desconto como algo que você pode mudar e compare as opções sugeridas.
lang: pt
section: stories
number: 14
slug: how-to-test-a-sales-plan
icon: wand-sparkles
permalink: "/pt/stories/how-to-test-a-sales-plan/"
video: N1Z7GYS16Ug
start: 895.3
end: 1050.8
moments:
- at: 895
  label: What-if dentro do modelo
- at: 942
  label: Boston, maio, camisetas jersey
- at: 958
  label: Marque o desconto como mutável
- at: 970
  label: Três descontos para escolher
- at: 1010
  label: 811 contra as médias de sempre
- at: 1027
  label: Os motivos do número
questions:
- q: Por que uma previsão às vezes não mostra nenhuma melhoria sugerida?
  a: Os campos marcados como mutáveis já têm o melhor valor, ou nenhum outro valor aumenta o resultado o bastante. Também pode ser que nenhum campo foi marcado.
- q: Como usar a página Predictions para mostrar um modelo ao negócio?
  a: Informe dois ou três casos que eles conhecem bem e compare o resultado com a experiência deles. Se um motivo soar errado, confira os dados antes de implantar.
---
Você não precisa implantar um modelo para testá-lo. A página Predictions funciona como o cartão que os usuários vão ver depois, mas só dentro do modelo.

1. Escolha os valores que você conhece. No exemplo: Boston, maio, camisetas jersey, sem promoção.
2. Marque o desconto como um valor que você pode mudar.
3. Leia a previsão. São 811 peças.
4. Olhe as sugestões. Um desconto de 5%, 10% ou 20% aumentaria o número, e cada opção mostra quanto.

Escolha 10% e a previsão sobe. Não aparecem mais sugestões, porque não sobra nada melhor para esse campo.

811 é muito? Compare com médias que você conhece: 335 em todas as linhas e cerca de 800 para Boston. Então é um resultado normal para uma cidade forte.

A página também lista os principais motivos de cada previsão. É um bom jeito de mostrar a ideia a um gerente antes de qualquer coisa aparecer no Salesforce. As opções são estimativas de vendas passadas, não uma promessa.
