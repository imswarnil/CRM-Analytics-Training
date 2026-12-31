---
title: Deixe os datasets mais rápidos para consultar
description: Faça o trabalho pesado na carga dos dados, não na abertura do dashboard. Crie campos de flag, tire casas decimais e teste com dados realistas.
lang: pt
section: performance
number: 2
slug: how-to-make-datasets-faster
nav: Datasets mais rápidos
icon: database-zap
permalink: "/pt/performance/how-to-make-datasets-faster/"
video: 7GnANeEAS60
start: 169.6
end: 270.8
moments:
- at: 169
  label: A ordem dos grupos em SAQL
- at: 182
  label: Menos casas decimais
- at: 196
  label: Por que uma amostra de sandbox engana
- at: 244
  label: Crie flags na carga dos dados
- at: 262
  label: Campos em comum para dados conectados
questions:
- q: O que é cardinalidade e por que importa para a velocidade?
  a: É o número de valores diferentes em um campo. Agrupar por um campo com um milhão de valores, como um ID de registro, dá muito mais trabalho que agrupar por um com dez.
- q: O dashboard é rápido na sandbox e lento na produção. Por quê?
  a: A sandbox costuma ter menos linhas e valores menos variados. Teste com um volume e uma mistura de valores próximos da produção.
snippets:
- title: Uma flag para filtrar
  lang: saql
  code: |
    case
      when 'Amount' >= 100000 && 'DaysOpen' > 90 then "Yes"
      else "No"
    end
links:
- title: 'Trailhead: estude a camada de dados'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
O trabalho feito uma vez, na carga dos dados, não se repete para cada usuário.

**Crie flags cedo.** Se um gráfico verifica quatro condições para achar negócios em risco, faça essa verificação na receita ou no dataflow e salve a resposta como "Yes" ou "No". O dashboard então filtra por um campo, e todos os gráficos usam a mesma regra.

**Tire casas decimais.** Uma idade em dias não precisa de nenhuma.

**Cuide da ordem dos grupos.** Em SAQL pesado, agrupe primeiro pelo campo com mais valores diferentes e depois ordene o resultado do jeito que quiser.

**Adicione campos em comum.** Região, proprietário ou conta em todos os datasets permitem conectá-los sem binding.

O erro a evitar é testar com uma amostra fácil. Se você copia um milhão de linhas e todas vêm de um estado, um gráfico por estado parece muito rápido. A produção tem todos os estados e muitos outros valores. Copie uma amostra com a mesma mistura dos dados reais.
