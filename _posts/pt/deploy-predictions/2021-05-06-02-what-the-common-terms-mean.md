---
title: 'Termos do Einstein Discovery: granularidade, binning e vazamento'
nav: Termos principais
description: 'As palavras que você vê antes de implantar um modelo: data prep, granularidade, binning, outliers, vazamento de dados, colinearidade e coeficientes, sem complicar.'
lang: pt
section: deploy-predictions
number: 2
slug: what-the-common-terms-mean
icon: book-open
permalink: "/pt/deploy-predictions/what-the-common-terms-mean/"
video: yS1hQtdjGr4
start: 220.9
end: 460.2
moments:
- at: 220
  label: Campos que você prepara nos dados
- at: 286
  label: Uma história e suas variáveis
- at: 309
  label: Binning e o nível da linha
- at: 348
  label: Outliers no valor dos negócios
- at: 397
  label: Um campo que entrega a resposta
- at: 440
  label: O que são coeficientes
questions:
- q: Que erros você deve descartar antes de implantar um modelo?
  a: Granularidade errada, campos preenchidos depois do resultado, valores extremos e métricas que ninguém conferiu. Todos são mais baratos de corrigir antes de os usuários verem uma pontuação.
- q: O que é vazamento de dados (data leakage)?
  a: Um campo guarda a resposta, ou só é preenchido porque o resultado aconteceu, como o motivo do churn. O modelo parece ótimo no treino e falha com registros abertos.
---
Aprenda estas palavras antes de implantar. Elas também ajudam você a conferir se o modelo está pronto.

**Data prep.** Você monta o dataset com dataflows ou receitas: fórmulas, flags e fontes combinadas. Leva tempo, então planeje.

**Variáveis.** O resultado (outcome) é o que você maximiza ou minimiza. As variáveis de entrada são datas, números e categorias de texto.

**Binning.** Os números são agrupados em faixas. Você pode mudar as faixas.

**Granularidade (grain).** O que uma linha representa. Para prever churn, uma linha é uma conta. Para negócios, uma linha é uma oportunidade.

**Outliers.** Valores fora do comum, como um negócio de 3 milhões quando a maioria está bem abaixo de 1 milhão.

**Vazamento de dados.** Um campo que entrega a resposta, como o motivo do churn. Remova.

**Coeficientes.** O efeito positivo ou negativo de cada valor sobre o resultado.

**Validação K-fold.** Os dados são divididos em quatro partes para testar o modelo. Olhe as métricas antes de aceitar.
