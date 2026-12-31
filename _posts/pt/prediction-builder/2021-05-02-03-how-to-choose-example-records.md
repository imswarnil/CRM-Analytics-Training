---
title: Escolha os dados com os quais o Einstein aprende
description: Diga ao Prediction Builder qual campo guarda a resposta e com quais registros aprender. Você precisa de ao menos 400 registros, com 100 de cada resposta.
lang: pt
section: prediction-builder
number: 3
slug: how-to-choose-example-records
nav: Registros de exemplo
icon: history
permalink: "/pt/prediction-builder/how-to-choose-example-records/"
video: xnCiaQRCIX8
start: 223.1
end: 390.0
moments:
- at: 223
  label: O campo que guarda a resposta
- at: 259
  label: Aprenda com registros passados
- at: 290
  label: Faturas antigas e faturas abertas
- at: 331
  label: Confira os dados
- at: 348
  label: O número mínimo de registros
questions:
- q: De quantos registros uma previsão de sim ou não precisa?
  a: Pelo menos 400 registros passados, com pelo menos 100 sim e 100 não. Mais registros normalmente dão um resultado melhor.
- q: Qual é a diferença entre o conjunto de exemplo e o conjunto de previsão?
  a: O conjunto de exemplo tem registros em que o resultado é conhecido, e o modelo aprende com eles. O conjunto de previsão tem os registros abertos que vão receber uma pontuação.
- q: Por que faturas abertas precisam ficar fora do conjunto de exemplo?
  a: O resultado delas ainda não é conhecido. Uma fatura não paga contaria como não atrasada, e o modelo aprenderia algo falso.
---
O Einstein aprende com casos em que você já sabe o final. Diga duas coisas a ele.

**Qual é a resposta?** O exemplo usa um campo de fórmula que é verdadeiro quando a fatura foi paga com atraso. Se você consegue colocar a resposta em um relatório, consegue prever. O construtor também permite descrever sim e não com filtros, então nem sempre é preciso um campo novo.

**Quais registros estão finalizados?** Uma fatura com o status Pending ainda não tem resposta. Todas as outras têm. O filtro "status is not Pending" dá os registros para aprender. As pendentes são as que vão receber pontuação.

Depois olhe o verificador de dados à direita. Você precisa de pelo menos:

- 400 registros passados no total
- 100 com a resposta sim
- 100 com a resposta não

Ele também mostra quantos registros abertos serão pontuados.

5.000 faturas com só 40 atrasadas não bastam. Use um segmento mais amplo ou um período mais longo.
