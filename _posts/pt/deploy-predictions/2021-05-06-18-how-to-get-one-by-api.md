---
title: 'Previsão por API: pontuação, motivos e melhorias'
nav: Prever por API
description: Outro sistema envia valores de campos ao Salesforce e recebe uma previsão. Veja a requisição e as configurações para motivos e melhorias.
lang: pt
section: deploy-predictions
number: 18
slug: how-to-get-one-by-api
icon: braces
permalink: "/pt/deploy-predictions/how-to-get-one-by-api/"
video: rrJG90wzjqw
start: 997.8
end: 1100.7
moments:
- at: 997
  label: A terceira forma de usar uma previsão
- at: 1010
  label: Envie campos e receba uma resposta
- at: 1023
  label: O que o dataflow não devolve
- at: 1039
  label: Onde achar a documentação
- at: 1068
  label: As três formas juntas
questions:
- q: Sua chamada de API devolve uma pontuação, mas nenhum motivo. Por quê?
  a: 'Desde a versão 50.0 da API, só a previsão volta por padrão. Peça mais nas configurações: maxMiddleValues para os principais motivos e maxPrescriptions para as melhorias.'
- q: Quantos registros do Salesforce você pode pontuar em uma requisição de API?
  a: Até 200 IDs de registro. Para mais, divida em várias requisições ou use um trabalho de pontuação em massa.
snippets:
- title: Requisição para POST /smartdatadiscovery/predict
  lang: json
  code: |
    {
      "predictionDefinition": "YOUR_PREDICTION_ID",
      "type": "RawData",
      "columnNames": ["City", "Month", "Item", "Promotion", "Discount"],
      "rows": [["Boston", "August", "Sunglasses", "None", "0.05"]],
      "settings": { "maxMiddleValues": 3, "maxPrescriptions": 3 }
    }
links:
- title: 'Trailhead: obtenha previsões com requisições REST'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
Uma loja virtual ou uma ferramenta de planejamento pode usar a mesma previsão. Ela envia uma requisição ao Salesforce com três coisas: o ID da previsão, os nomes das colunas e uma ou mais linhas de valores. A resposta tem uma previsão para cada linha, na mesma ordem.

Você também pode enviar os IDs de registros do Salesforce, se a previsão pertence àquele objeto. Aí o Salesforce lê os valores sozinho.

A API pode devolver a pontuação, os principais motivos e as melhorias sugeridas. Os dois últimos precisam ser pedidos nas configurações. O dataflow deste vídeo dá só a pontuação.

Você precisa de uma licença que inclua o Einstein Discovery e de um desenvolvedor para montar a chamada.

Agora você conhece as três formas:

- **Página de registro**, para uma decisão sobre um registro
- **Dataset**, para listas, dashboards e testes discretos
- **API**, para tudo fora do Salesforce

Todas podem usar o mesmo modelo, então você treina uma vez e escolhe o lugar que serve ao usuário.
