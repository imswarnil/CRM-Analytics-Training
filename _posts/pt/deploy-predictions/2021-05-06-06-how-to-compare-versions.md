---
title: Compare versões do modelo antes de implantar
nav: Comparar versões
description: Mude uma configuração, rode de novo e coloque duas versões lado a lado. Veja R², MAE e os insights que mudaram antes de decidir o que implantar.
lang: pt
section: deploy-predictions
number: 6
slug: how-to-compare-versions
icon: git-compare-arrows
permalink: "/pt/deploy-predictions/how-to-compare-versions/"
video: yS1hQtdjGr4
start: 1138.7
end: 1444.0
moments:
- at: 1138
  label: Recursos novos na história
- at: 1158
  label: Alertas e correlações nas configurações
- at: 1184
  label: Histórico de versões
- at: 1197
  label: Escolha um algoritmo ou deixe escolher
- at: 1250
  label: 'Teste: o modelo sem a cidade'
- at: 1313
  label: Dois modelos lado a lado
- at: 1376
  label: Quais insights mudaram
questions:
- q: Duas versões de um modelo usam linhas diferentes. O que lembrar ao compará-las?
  a: As métricas são medidas em dados diferentes, então um número melhor pode só significar linhas mais fáceis. Compare como cada versão se sai nos registros que você realmente vai pontuar.
- q: Como você decide que um modelo está pronto para implantar?
  a: A qualidade basta para a decisão que ele apoia, os principais motivos fazem sentido para o negócio e as últimas mudanças não trouxeram ganho real.
---
Não implante a primeira versão. Tente algumas mudanças e compare.

As configurações mostram os alertas: outliers, um preditor muito forte, possíveis duplicadas. Ali você também pode escolher outro algoritmo ou deixar a ferramenta escolher o melhor. Cada mudança cria uma versão nova, e o histórico de versões leva você de volta a uma antiga.

Para um teste, tire a cidade, como o alerta sugere. O R² cai para cerca de 0,32, então o modelo perdeu muito. A cidade deve ficar.

Há duas formas de comparar:

- **Modelos.** Veja R², MAE e outras métricas de duas versões lado a lado. R² maior e MAE menor são melhores.
- **Insights.** Veja quais gráficos mudaram. É útil depois de uma mudança pequena, como remover as linhas sem promoção.

Enquanto muda colunas, você também pode recalcular as correlações sem uma execução completa. Isso dá uma primeira ideia rápida.

Os botões mudaram de lugar desde o vídeo, mas o trabalho é o mesmo: mudar, rodar, comparar.
