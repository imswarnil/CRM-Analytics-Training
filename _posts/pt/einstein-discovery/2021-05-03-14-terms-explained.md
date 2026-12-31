---
title: 'Termos do Einstein Discovery: um glossário curto'
nav: Glossário de termos
description: Significados simples para binning, features, outliers, indicadores fortes, colinearidade, vazamento de dados, segmentos e estado terminal.
lang: pt
section: einstein-discovery
number: 14
slug: terms-explained
icon: book-a
permalink: "/pt/einstein-discovery/terms-explained/"
video: 8j8znCSR_SU
start: 1793.9
end: 2089.6
moments:
- at: 1793
  label: Palavras de preparação de dados
- at: 1840
  label: Entradas, categorias e features
- at: 1910
  label: Binning e granularidade
- at: 1943
  label: Outliers e indicadores fortes
- at: 1978
  label: Colinearidade e vazamento
- at: 2020
  label: Palavras para previsões
questions:
- q: O que é one-hot encoding, e você precisa fazer isso no Einstein Discovery?
  a: Ele transforma cada valor de uma coluna de texto em uma coluna própria de sim ou não, para o modelo usar. O Einstein Discovery faz isso por você.
- q: Como tratar outliers antes de criar um modelo?
  a: Primeiro veja se são erros ou reais. Três negócios de 20 milhões entre negócios abaixo de 1 milhão podem puxar as médias, então você pode filtrá-los ou dar a eles um modelo próprio.
- q: O que é o mapeamento de campos ao implantar um modelo?
  a: Você liga cada entrada do modelo a um campo do Salesforce. Se entradas faltam ou apontam para o campo errado, a pontuação fica menos precisa.
links:
- title: 'Trailhead: conheça o Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
**Preparando dados**
- **Campo derivado:** um que você cria, como uma duração ou uma flag.
- **Granularidade (grain):** o que uma linha representa.

**Criando**
- **Entrada e saída:** os campos que podem ter influência e o resultado que você quer mudar.
- **Variável categórica:** uma coluna de texto, chamada de dimensão no CRM Analytics.
- **Feature:** uma entrada do modelo. Em uma coluna de texto, cada valor, como uma região, conta como uma feature própria.
- **Binning:** colocar números em faixas.
- **Outlier:** um valor muito distante dos demais.
- **Indicador forte:** um campo que quase entrega a resposta.
- **Colinearidade:** duas entradas dizem quase o mesmo, como bairro e código postal.
- **Vazamento de dados (data leakage):** uma entrada contém informação de depois do fato.

**Usando**
- **Segmento:** um grupo de registros com o próprio modelo.
- **Estado terminal:** o ponto em que o resultado real é conhecido, como um negócio fechado.

As pessoas costumam confundir os dois últimos do segundo grupo. A colinearidade torna os motivos difíceis de separar. O vazamento torna o modelo inteiro errado para registros novos.
