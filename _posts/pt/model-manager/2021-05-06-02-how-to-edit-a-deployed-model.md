---
title: Edite um modelo implantado e ache o ID da previsão
nav: Editar o modelo
description: Corrija colunas faltando, desative um modelo, abra a história por trás dele e copie o ID da previsão, tudo no Model Manager e sem implantar de novo.
lang: pt
section: model-manager
number: 2
slug: how-to-edit-a-deployed-model
icon: settings-2
permalink: "/pt/model-manager/how-to-edit-a-deployed-model/"
video: CMAFDfxLQLc
start: 129.9
end: 298.6
moments:
- at: 129
  label: Leia a lista de previsões
- at: 170
  label: Corrija colunas no mapa de campos
- at: 200
  label: Desative um modelo ou abra a história
- at: 256
  label: Copie o ID da previsão
- at: 271
  label: Pontuar registros e limites diários
questions:
- q: Onde você acha o ID necessário para chamar uma previsão por Apex ou REST?
  a: Abra as configurações da previsão no Model Manager. O ID da definição de previsão aparece ali e começa com 1OR.
- q: Uma previsão mostra um alerta de colunas faltando. O que você confere primeiro?
  a: O mapa de campos. Uma coluna do modelo pode não estar mapeada, ou o campo do Salesforce mapeado pode estar vazio ou renomeado. Corrija o mapeamento nas configurações em vez de implantar de novo.
- q: O que é um estado terminal?
  a: A condição que diz que um registro está finalizado, como Closed igual a true em uma oportunidade. Só registros finalizados têm um resultado real para comparar com a previsão.
snippets:
- title: Peça uma previsão por REST (POST .../smartdatadiscovery/predict)
  lang: json
  code: |
    {
      "predictionDefinition": "yourPredictionDefinitionId",
      "type": "RawData",
      "columnNames": ["Amount", "Region", "Lead_Source"],
      "rows": [["25000", "Germany", "Web"]]
    }
links:
- title: 'Trailhead: obtenha previsões com requisições REST'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
Clique em uma previsão para ver os modelos dela. Se houver vários, o número mostra a ordem em que são testados.

Há dois conjuntos de configurações, e as pessoas costumam confundi-los:

1. **Model settings** (configurações do modelo) guardam o mapa de campos, o filtro de segmento e as variáveis acionáveis. Venha aqui quando um alerta disser que falta uma coluna.
2. **Prediction settings** (configurações da previsão) guardam o objeto, o campo que recebe a pontuação e o estado terminal.

O menu ao lado de um modelo também permite desativá-lo ou abrir a história de onde ele veio. Isso ajuda quando você encontra um modelo meses depois e ninguém lembra como foi feito. Hoje a Salesforce quase sempre diz "modelo" onde o vídeo diz "história".

As configurações da previsão também mostram o ID dela. Copie quando um desenvolvedor quiser chamar a previsão pela API.

Você também pode pontuar registros daqui. Há um limite a cada 24 horas. Se um trabalho grande o atingir, a pontuação pausa e continua no dia seguinte.
