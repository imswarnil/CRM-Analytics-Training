---
title: Faça perguntas em linguagem simples (em inglês)
nav: Perguntar com palavras
description: Digite uma pergunta como "amount by industry" e receba um gráfico. Saiba qual configuração ligar e como escrever a pergunta para funcionar.
lang: pt
section: explore-data
number: 6
slug: how-to-ask-questions-in-plain-words
icon: message-circle-question-mark
permalink: "/pt/explore-data/how-to-ask-questions-in-plain-words/"
video: G3NLtd5A1VM
start: 890.5
end: 996.2
moments:
- at: 890
  label: Por que perguntas digitadas importam
- at: 919
  label: A configuração por trás
- at: 945
  label: Coloque a medida primeiro
- at: 970
  label: As cores vêm junto
questions:
- q: A caixa de perguntas digitadas não aparece em uma lente. O que você confere?
  a: Confira se Enable Conversational Exploration está ativado nas configurações de Analytics em Setup.
- q: Como você prepara um dataset para que as perguntas digitadas funcionem bem?
  a: Dê aos campos os nomes que as pessoas usam ao falar, como Account Name ou Industry, e esconda campos que ninguém precisa. As sugestões ficam mais fáceis de entender.
links:
- title: 'Trailhead: crie um dashboard com uma consulta conversacional'
  url: https://trailhead.salesforce.com/content/learn/projects/quick-start-einstein-analytics/create-a-dashboard-and-query
---
Você pode digitar uma pergunta e deixar a lente montar o gráfico. A Salesforce chama isso de exploração conversacional (conversational exploration). Ajuda quem não sabe qual botão agrupa os dados.

Um administrador ativa uma vez, em Setup, nas configurações de Analytics.

Depois abra um dataset e digite. Comece pela medida e depois diga como dividir:

- `amount by industry`
- a mesma pergunta com o tipo de conta como segundo grupo

Enquanto você digita, aparecem sugestões. Escolha a que indica o campo certo, porque "industry" pode existir em mais de um objeto. O gráfico muda na hora, e dali você continua com as ferramentas normais da lente.

Os rótulos e as cores que você definiu no painel Fields também são usados aqui. É um bom motivo para fazer esse trabalho primeiro: as pessoas digitam "rep name", não `OwnerId.Name`.

Se a resposta parecer estranha, leia o que o gráfico diz que está medindo. A causa mais comum é um campo parecido escolhido nas sugestões, não um cálculo errado.
