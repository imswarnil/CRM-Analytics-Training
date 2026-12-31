---
title: Um só filtro de data para dois datasets
description: Um widget de data filtra só o próprio dataset. Conecte o campo de data dos dois e confira se os números mudam quando o usuário escolhe um trimestre.
lang: pt
section: connect-datasets
number: 3
slug: how-to-share-one-date-filter
nav: Conectar filtro de data
icon: calendar-range
permalink: "/pt/connect-datasets/how-to-share-one-date-filter/"
video: ohWr_sTvH3c
start: 365.1
end: 522.0
moments:
- at: 365
  label: Decida qual dataset comanda
- at: 392
  label: Adicione um widget de data de fechamento
- at: 438
  label: O segundo dataset ignora a data
- at: 466
  label: Conecte os dois campos de data
- at: 486
  label: Teste com o trimestre atual
questions:
- q: Por que testar um filtro de data em todos os gráficos?
  a: Um gráfico de um dataset sem conexão mantém os números antigos e não avisa nada. O usuário então compara um trimestre com todo o período sem saber.
- q: Dois datasets têm campos de data diferentes, como data de fechamento e data de criação. Você deve conectá-los?
  a: Só se o negócio concordar que eles significam a mesma coisa neste dashboard. Tecnicamente funciona, mas os gráficos passam a contar eventos diferentes no mesmo período.
---
Comece decidindo qual dataset comanda. Este dashboard é sobre oportunidades, e o gráfico de produtos só acrescenta detalhe. Então os filtros são criados sobre o dataset de oportunidades e repassados aos produtos.

1. Arraste um widget de data. Escolha o dataset de oportunidades, não o de produtos, e o campo de data de fechamento.
2. No modo de visualização, escolha um período e observe um número no gráfico de produtos. No exemplo ele fica em 353, então a data não chega até ele.
3. Volte ao modo de edição e abra o **Connect Data Sources**.
4. Crie uma conexão para a data de fechamento: o campo de data do primeiro dataset e depois o do segundo.
5. Salve e teste com o trimestre atual. O número cai para 51.

Datas causam mais problemas, porque o erro é difícil de ver. O gráfico de produtos continua com boa cara, mas mostra todos os anos ao lado de um trimestre de oportunidades. Anote um número antes de filtrar e depois confira se ele mudou.
