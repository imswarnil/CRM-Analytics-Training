---
title: O que uma receita pode fazer
nav: O que a receita faz
description: Uma receita lê objetos sincronizados e datasets, junta e limpa, cria campos e grava um dataset. Veja as tarefas possíveis antes de criar uma.
lang: pt
section: recipes
number: 1
slug: what-a-recipe-can-do
icon: cooking-pot
permalink: "/pt/recipes/what-a-recipe-can-do/"
video: RwAjt3m4uBU
start: 19.2
end: 139.7
moments:
- at: 19
  label: Onde as receitas ficam na camada de dados
- at: 45
  label: Fontes que alimentam uma receita
- at: 72
  label: Receita ou criador de datasets
- at: 99
  label: A lista de tarefas de uma receita
questions:
- q: Por que preparar dados em uma receita e não em cada dashboard?
  a: O trabalho é feito uma vez, quando a receita roda. Todos os dashboards usam o mesmo campo com a mesma definição, e as consultas têm menos a calcular.
- q: Você escolheria uma receita ou um dataflow para um trabalho novo?
  a: Uma receita. A Salesforce recomenda receitas para trabalhos novos, e elas têm tipos de join e transformações de machine learning que os dataflows não têm.
links:
- title: 'Trailhead: prepare seus dados'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Uma receita fica entre seus dados brutos e seus dashboards. Ela lê dados que já estão no CRM Analytics, muda e salva o resultado.

A entrada pode ser um objeto sincronizado do Salesforce, uma tabela sincronizada de outro sistema ou um dataset que já existe. A saída normalmente é um dataset que dashboards, lentes e o Einstein Discovery conseguem ler.

Estas são as tarefas vistas nas próximas partes:

- Juntar ou buscar (lookup) dados de duas fontes.
- Adicionar campos calculados, faixas de datas e rótulos.
- Agrupar linhas e levar o total de volta a cada linha.
- Comparar uma linha com a linha anterior.
- Guardar um histórico datado dos dados.
- Achatar (flatten) uma hierarquia para a segurança em nível de linha.
- Buscar vários valores de uma vez.
- Pontuar linhas com uma previsão.

Parte disso dá para fazer em um dashboard. Use a receita quando vários dashboards precisam do resultado. Assim a regra fica em um só lugar, e uma mudança chega a todos os gráficos depois da próxima execução.
