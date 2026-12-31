---
title: Como baixar dados para Excel ou CSV
description: Baixe um widget como imagem, Excel ou CSV, pegue todas as colunas com uma values table e aumente o limite de 100 linhas sem deixar o dashboard lento.
lang: pt
section: share-dashboards
number: 3
slug: how-to-download-data-to-excel
nav: Baixar dados
icon: download
permalink: "/pt/share-dashboards/how-to-download-data-to-excel/"
video: O3VOuWrCsIY
start: 330.3
end: 596.4
moments:
- at: 330
  label: Imagem, Excel ou CSV de um widget
- at: 363
  label: Por que um gráfico dá só duas colunas
- at: 400
  label: O limite de 100 linhas e como aumentar
- at: 455
  label: Coloque downloads grandes em outro dashboard
- at: 507
  label: Acima de 10.000 linhas
- at: 588
  label: A permissão necessária
questions:
- q: Um usuário exporta um gráfico e recebe só duas colunas. O que você diz?
  a: A exportação traz o que a consulta devolve, então um gráfico agrupado por nome com um valor dá duas colunas. Use uma values table para ter dados linha a linha com todos os campos.
- q: Os usuários não veem a opção de baixar dados. O que você confere?
  a: Confira se o conjunto de permissões deles inclui a permissão Download CRM Analytics Data. Depois confira se as ações de widget não estão escondidas naquele widget.
- q: Por que não aumentar o limite de linhas na tabela do dashboard principal?
  a: A consulta maior roda para todos que abrem o dashboard. Coloque a tabela de exportação em um dashboard próprio, para que só quem precisa do arquivo espere por ela.
snippets:
- title: Consulta linha a linha com um limite maior
  lang: saql
  code: |
    q = load "Opportunities";
    q = foreach q generate 'Name' as 'Name', 'StageName' as 'StageName', 'Amount' as 'Amount';
    q = order q by 'Amount' desc;
    q = limit q 10000;
---
Abra o menu de um widget e escolha **Share** para baixar só esse widget, como imagem, arquivo Excel ou CSV.

O arquivo tem o que a consulta do widget devolve. Um gráfico agrupado pelo nome da oportunidade dá um nome e um valor, nada mais. Para o detalhe completo, baixe de uma **values table**, que mostra linhas sem agrupamento.

Uma values table devolve 100 linhas por padrão, porque ninguém rola mais que isso em um dashboard. Você pode aumentar o limite da consulta para 10.000 no editor. Um limite maior pode ser definido na própria consulta, mas aí o navegador precisa montar o arquivo. Com uma tabela larga, isso pode levar muitos minutos e falhar. Teste ou divida a exportação por divisão ou ano.

Não coloque uma tabela grande de exportação no dashboard que todos usam, porque ela deixa cada visita mais lenta. Faça um dashboard separado, com um nome como Download Data.

Os usuários também precisam da permissão para baixar dados, dada em um conjunto de permissões.
