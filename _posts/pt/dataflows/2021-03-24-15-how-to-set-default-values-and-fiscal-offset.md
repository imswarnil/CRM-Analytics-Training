---
title: Valores padrão e deslocamento do mês fiscal em um dataflow
description: Selecione um campo que falta no nó sfdcDigest, defina o deslocamento do mês fiscal nas datas e troque dimensões vazias por um padrão como N/A.
lang: pt
section: dataflows
number: 15
slug: how-to-set-default-values-and-fiscal-offset
nav: Padrões e mês fiscal
icon: calendar-cog
permalink: "/pt/dataflows/how-to-set-default-values-and-fiscal-offset/"
video: RMf50gmKnng
start: 1480.1
end: 1561.6
moments:
- at: 1480
  label: Adicione um campo que falta
- at: 1499
  label: Defina o deslocamento do mês fiscal
- at: 1521
  label: Valores padrão para dimensões
- at: 1542
  label: Campos multivalor
questions:
- q: O ano fiscal da empresa começa em outubro. O que você muda?
  a: Defina o fiscal month offset como 9 nos campos de data do dataflow. Use o mesmo deslocamento para todas as datas de um dataset, ou filtros fiscais podem dar resultados errados.
- q: Faltam algumas linhas em um gráfico de barras agrupado por região. Qual pode ser a causa?
  a: Linhas com região nula. Dê à dimensão um valor padrão como N/A, para elas aparecerem como um grupo próprio.
links:
- title: 'Trailhead: extraia dados do Salesforce para o CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
O nó sfdcDigest é onde você configura os campos que lê do Salesforce. Clique no nó para mudá-los.

- **Campo que falta:** abra a lista de campos, selecione o campo, e ele segue para os próximos nós.
- **Ano fiscal:** abra um campo de data e defina o fiscal month offset (deslocamento do mês fiscal). É o número de meses depois de janeiro, então outubro é 9.
- **Valor padrão:** dê a cada dimensão um padrão como "N/A". Valores vazios podem estragar seus grupos, e um gráfico de barras pode não mostrar que eles estão lá.
- **Campo multivalor:** marque como multivalor e defina o separador.

Uma mudança no nó digest passa para todos os nós abaixo dele. Atualize o dataflow, execute e confira os novos valores no dataset.
