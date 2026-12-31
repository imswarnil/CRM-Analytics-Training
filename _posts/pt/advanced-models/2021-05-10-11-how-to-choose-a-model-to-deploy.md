---
title: Como escolher qual modelo do Einstein Discovery implantar
nav: Qual implantar
description: Compare modelos com AUC, Gini, R², MAE e RMSE e veja de onde vêm as colunas. O modelo mais simples muitas vezes é o melhor para implantar.
lang: pt
section: advanced-models
number: 11
slug: how-to-choose-a-model-to-deploy
icon: trophy
permalink: "/pt/advanced-models/how-to-choose-a-model-to-deploy/"
video: 1vYfxiqKStU
start: 303.1
end: 455.4
moments:
- at: 303
  label: AUC na aba de validação cruzada
- at: 328
  label: Compare duas histórias pelo Gini
- at: 356
  label: Métricas para previsões de números
- at: 394
  label: As colunas estão no Salesforce?
- at: 433
  label: Comece com um bom modelo
questions:
- q: Qual é a diferença entre MAE e RMSE?
  a: Os dois medem o erro típico na unidade do resultado, e menor é melhor. O RMSE eleva os erros ao quadrado primeiro, então poucos erros grandes o aumentam muito mais que o MAE.
- q: Dois modelos têm quase a mesma qualidade. Como você escolhe?
  a: Fique com o que tem menos colunas e que são fáceis de obter na produção. É mais fácil de explicar e manter, e há menos coisas que podem quebrar.
- q: Que valor de AUC significa que o modelo só está chutando?
  a: 0,5. Um valor de 1,0 parece perfeito, mas normalmente significa que uma coluna contém a resposta.
links:
- title: 'Einstein Discovery: quão bom é o meu modelo de verdade?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: O nó Predict em receitas
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Agora compare as duas histórias. Para um resultado de sim ou não, use uma mesma medida nas duas, como Gini ou AUC.

Antes das colunas extras, o Gini era 0,451. Depois de adicioná-las e limpar, ficou em 0,450. Todo aquele trabalho não mudou nada, então implante a primeira.

Para um resultado numérico, olhe três valores:

- **R²**: quanto maior, melhor
- **MAE**, o tamanho médio do erro: quanto menor, melhor
- **RMSE**, que pune mais os erros grandes: quanto menor, melhor

Depois faça uma pergunta prática: de onde vêm as colunas? Para pontuar registros do Salesforce, o modelo precisa desses valores nos registros. Se uma coluna vem de outro sistema, alguém precisa criar e manter um jeito de trazê-la. Isso pode levar meses. Outro caminho é o nó Predict em uma receita, que pontua linhas de um dataset, então dados de fora podem ser usados ali.

Não espere o modelo perfeito. Coloque um bom para trabalhar agora e troque quando houver dados melhores.
