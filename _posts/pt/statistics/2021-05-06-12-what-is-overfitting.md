---
title: O que é overfitting? Como ver em um modelo
nav: Overfitting
description: 'Um modelo que acerta todos os pontos de treino pode falhar em dados novos. Os dois sinais de overfitting: erro grande no teste e coeficientes enormes.'
lang: pt
section: statistics
number: 12
slug: what-is-overfitting
icon: brain
permalink: "/pt/statistics/what-is-overfitting/"
video: o2_2j4X1KQI
start: 389.5
end: 533.1
moments:
- at: 389
  label: Dez pontos para aprender
- at: 406
  label: Divida em treino e teste
- at: 421
  label: Uma linha que passa por todos os pontos
- at: 459
  label: Erro zero, depois 235
- at: 473
  label: Coeficientes grandes demais
questions:
- q: Como você percebe que um modelo está com overfitting?
  a: Ele vai muito bem nos dados de treino e claramente pior em dados que não viu. Coeficientes muito grandes que se anulam são outro sinal.
- q: Como reduzir o overfitting?
  a: Use mais linhas, remova colunas fracas, use um modelo mais simples ou adicione uma penalidade a coeficientes grandes. Confira cada mudança em dados que o modelo não viu.
links:
- title: 'Einstein Discovery: quão bom é o meu modelo de verdade?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Pegue dez pontos com uma tendência clara. Use cinco para criar um modelo e guarde cinco para testar.

Se você der liberdade suficiente ao modelo, ele desenha uma curva que passa por todos os pontos de treino. O erro de treino é zero, o que parece ótimo. Nos outros cinco pontos, o erro ao quadrado é 235. A curva decorou os pontos exatos e perdeu a tendência. Isso é overfitting.

Há dois sinais:

1. **Uma grande diferença entre o erro de treino e o de teste.** Sempre julgue um modelo em dados que ele não usou para aprender.
2. **Coeficientes muito grandes.** Os resultados aqui ficam entre cerca de -7,5 e +5, mas os coeficientes vão de -39 a +19. O modelo soma números grandes e os tira de novo para acertar cada ponto.

O segundo sinal é útil. Se coeficientes grandes vêm com overfitting, você pode punir o modelo por deixá-los grandes. Essa é a ideia da regressão ridge.

Uma verificação rápida no dia a dia: se um modelo parece quase perfeito, primeiro desconfie e só depois comemore.
