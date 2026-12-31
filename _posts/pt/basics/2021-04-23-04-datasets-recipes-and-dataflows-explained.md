---
title: Datasets, receitas, dataflows e sincronização
description: A sincronização copia os dados, receitas e dataflows transformam e os datasets guardam para consultas rápidas. Veja por que começar pelas receitas.
lang: pt
section: basics
number: 4
slug: datasets-recipes-and-dataflows-explained
nav: Datasets e receitas
icon: database
permalink: "/pt/basics/datasets-recipes-and-dataflows-explained/"
video: aPwndqsmaGk
start: 662.1
end: 793.0
moments:
- at: 662
  label: 'A camada de dados: guardar e preparar'
- at: 687
  label: A sincronização traz os dados
- at: 726
  label: Dataflows e receitas preparam os dados
- at: 769
  label: Os datasets guardam os dados
questions:
- q: Qual é a diferença entre um dataflow e uma receita?
  a: Os dois preparam dados e criam datasets. Dataflows são a ferramenta mais antiga. Receitas são visuais e mostram uma prévia dos dados em cada etapa, então use receitas em trabalhos novos.
- q: O que é a sincronização de dados e por que usar?
  a: Ela copia objetos do Salesforce e dados externos para o CRM Analytics antes da execução das receitas. Várias receitas podem usar a mesma cópia, e a sincronização incremental traz só o que mudou.
links:
- title: 'Trailhead: integração de dados para o CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_beginning_the_data_journey
---
O produto tem três camadas: dados, design e inteligência. Esta parte trata da camada de dados, na ordem em que os dados andam.

1. **A sincronização de dados** copia objetos e tabelas externas para uma área intermediária. Nos objetos do Salesforce você pode adicionar filtros e usar a sincronização incremental, para carregar só as mudanças.
2. **Dataflows e receitas** juntam as tabelas sincronizadas, calculam campos novos e gravam o resultado.
3. **Datasets** guardam esse resultado em um formato feito para consultas rápidas em muitas linhas. Todo gráfico que você cria lê de um deles.
4. **O monitor** mostra se cada um desses trabalhos rodou ou falhou.

Os dataflows vieram primeiro. O editor é difícil para iniciantes. As receitas fazem um trabalho parecido em uma tela visual, e é nelas que a Salesforce vem investindo. Aprenda primeiro as receitas, e aprenda a ler um dataflow, porque orgs mais antigas ainda usam.

Um ponto confunde muita gente: dados sincronizados não são um dataset. Você não consegue criar um gráfico com eles até que uma receita ou um dataflow os transforme em um.
