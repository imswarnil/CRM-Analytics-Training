---
title: Limites do Einstein Discovery e o pós-implantação
nav: Limites e próximos passos
description: Conheça os limites de linhas e colunas antes de planejar, veja os números atuais no Salesforce Help e acompanhe cada modelo depois de implantar.
lang: pt
section: einstein-discovery
number: 20
slug: what-are-the-limits
icon: ruler
permalink: "/pt/einstein-discovery/what-are-the-limits/"
video: ihmdSFf7-6Y
start: 1247.8
end: 1381.4
moments:
- at: 1247
  label: Implantação e histórico de versões
- at: 1265
  label: Pratique com dados que você conhece
- at: 1278
  label: Limites em uma org gratuita
- at: 1296
  label: Onde achar os limites
- at: 1327
  label: Limites de previsões
- at: 1352
  label: Acompanhe o que você implanta
questions:
- q: De quantas linhas e colunas um modelo do Einstein Discovery precisa?
  a: 'Pelo menos 400 linhas com resultado conhecido e 3 colunas: o resultado e duas entradas. O máximo é 20 milhões de linhas.'
- q: Que limites importam quando milhares de usuários vão ver uma previsão?
  a: O número de previsões que sua org pode rodar em um período. Conte os registros pontuados, a frequência das mudanças e a pontuação em massa, e compare com sua licença.
links:
- title: 'Salesforce Help: capacidades e requisitos do Einstein Discovery'
  url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5
- title: 'Trailhead: implante um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Quando gostar do modelo, você pode implantá-lo na mesma tela. O histórico de versões guarda execuções antigas, então dá para voltar.

Antes de planejar um projeto real, consulte os limites. Procure "Einstein Discovery Capacities and Requirements" no Salesforce Help. Os principais para criar um modelo:

- pelo menos 400 linhas em que o resultado é conhecido
- no máximo 20 milhões de linhas
- pelo menos 3 colunas: o resultado e mais duas

Orgs de prática gratuitas permitem menos que uma org paga. Os números do vídeo são de memória e de 2021, então confira a página atual.

Também há limites para quantas previsões você pode rodar. Multiplique o número de registros pela frequência com que mudam antes de prometer pontuações à empresa toda.

Depois da implantação, abra o Model Manager de vez em quando. Procure alertas e queda de precisão.

Para praticar, carregue um arquivo sobre algo que você conhece bem, do trabalho ou de um hobby. Você vai notar insights estranhos muito mais rápido do que com dados de outra pessoa.
