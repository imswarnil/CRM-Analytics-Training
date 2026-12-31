---
title: Conecte partes de datas entre dois datasets
description: O filtro de data funciona nos dois datasets, mas um clique em uma barra de mês não. Conecte os campos de ano e mês que o gráfico realmente envia.
lang: pt
section: bindings
number: 23
slug: how-to-connect-date-parts
nav: Partes de datas
icon: calendar-range
permalink: "/pt/bindings/how-to-connect-date-parts/"
video: _PUHjhqmH9I
start: 710.1
end: 1015.3
moments:
- at: 710
  label: Prepare as partes de data nos dados
- at: 784
  label: Datas conectadas e o filtro de data
- at: 828
  label: Um clique em um mês não faz nada
- at: 856
  label: O nome real de um grupo de data
- at: 894
  label: Edite a conexão no JSON
- at: 984
  label: Teste o clique
questions:
- q: Dois datasets estão conectados por Close Date, mas um clique em uma barra de mês não filtra o outro gráfico. Por quê?
  a: O gráfico envia o campo combinado de ano e mês, não a data. Esse campo combinado precisa da própria conexão.
- q: Onde calcular um bucket de data como "This week" ou "Late"?
  a: Na receita ou no dataflow. Vira um campo normal que todos podem filtrar, e nenhum binding é necessário.
snippets:
- title: Uma conexão por ano e mês
  lang: json
  code: |
    "dataSourceLinks": [
      {
        "label": "Close month",
        "name": "Link_Close_Month",
        "fields": [
          {
            "dataSourceName": "opportunities",
            "dataSourceType": "saql",
            "fieldName": "CloseDate_Year~~~CloseDate_Month"
          },
          {
            "dataSourceName": "opportunity_products",
            "dataSourceType": "saql",
            "fieldName": "Opportunity.CloseDate_Year~~~Opportunity.CloseDate_Month"
          }
        ]
      }
    ]
---
Dois datasets estão conectados pela data de fechamento. O filtro de data no topo muda os dois gráficos, como esperado. Mas um clique em uma barra de mês muda só o próprio dataset.

O motivo é o que o gráfico envia. Um gráfico agrupado por ano e mês não envia uma data. Envia um campo combinado com três til no meio, `CloseDate_Year~~~CloseDate_Month`. Sua conexão não o contém.

1. Olhe a consulta do gráfico e copie o nome do grupo de data.
2. Abra o JSON e ache `dataSourceLinks`.
3. Copie a conexão da data e cole como uma nova.
4. Na cópia, use o nome de ano e mês de cada dataset.

Mantenha a original também. O filtro de data ainda precisa dela. O vídeo a muda diretamente para poupar tempo.

Se um gráfico agrupa por trimestre, faça uma conexão para o nome do trimestre. Para seus próprios grupos de data, adicione um campo na receita e conecte-o.
