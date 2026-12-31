---
title: Crie uma previsão e escolha um segmento
description: Comece uma previsão no Setup, escolha o objeto do Salesforce e use um segmento para deixar de fora os registros em que a resposta já é conhecida.
lang: pt
section: prediction-builder
number: 2
slug: how-to-create-a-prediction
nav: Criar e segmentar
icon: target
permalink: "/pt/prediction-builder/how-to-create-a-prediction/"
video: xnCiaQRCIX8
start: 125.7
end: 222.8
moments:
- at: 125
  label: Abra o Prediction Builder no Setup
- at: 151
  label: Dê um nome e escolha o objeto
- at: 174
  label: Por que usar um segmento
- at: 193
  label: Deixe de fora os casos óbvios
questions:
- q: O que é um segmento no Einstein Prediction Builder?
  a: Um filtro que decide de quais registros a previsão trata. Registros fora do segmento não são usados para aprender e não recebem pontuação.
- q: Quando você criaria duas previsões para a mesma pergunta?
  a: Quando dois grupos se comportam de forma muito diferente, como clientes novos e antigos, e cada grupo tem registros suficientes para aprender.
---
1. No Setup, abra o Einstein Prediction Builder.
2. Crie uma previsão nova e dê um nome claro. Aqui é "Will Pay Late".
3. Escolha o objeto. Objetos padrão e personalizados funcionam, e este é um objeto Invoice personalizado.
4. Decida se precisa de um segmento.

Um segmento é um filtro nos registros. Há dois bons motivos para usar.

**Os grupos se comportam de forma diferente.** Clientes de dois estados ou dois países podem pagar de formas muito diferentes. Você pode criar uma previsão para cada grupo.

**A resposta é óbvia.** Alguns clientes pagam automaticamente, então nunca atrasam. Não há o que prever para eles. Se você os deixar, os resultados parecem melhores do que são, porque os casos fáceis sempre acertam. No exemplo, só entram faturas com o pagamento automático desligado.

Não corte pequeno demais. Cada segmento precisa de registros antigos suficientes para aprender, então comece com o grupo todo, a não ser que tenha um motivo para dividir.
