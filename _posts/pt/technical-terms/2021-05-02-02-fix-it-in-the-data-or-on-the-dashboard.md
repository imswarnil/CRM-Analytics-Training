---
title: Resolver nos dados ou no dashboard?
nav: Dados ou dashboard
description: Um cálculo pode ficar na receita ou em um dashboard. Coloque nos dados se vários dashboards precisam, e no dashboard se for algo pontual.
lang: pt
section: technical-terms
number: 2
slug: fix-it-in-the-data-or-on-the-dashboard
icon: scale
permalink: "/pt/technical-terms/fix-it-in-the-data-or-on-the-dashboard/"
video: gIba679YfL0
start: 138.4
end: 220.7
moments:
- at: 138
  label: Dois lugares para resolver um problema
- at: 150
  label: Resolva nos dados
- at: 178
  label: Resolva no dashboard
- at: 194
  label: O que isso custa depois
questions:
- q: Quando você calcularia um campo em uma receita e não em uma consulta do dashboard?
  a: Quando mais de um dashboard precisa dele, ou quando é lento calcular. Assim ele é calculado uma vez por execução e tem o mesmo significado em todo lugar.
- q: Qual é o risco de manter a lógica de negócio em consultas do dashboard?
  a: Cada dashboard tem a própria cópia. Quando a regra muda, alguém precisa achar e mudar todas, e normalmente uma é esquecida.
---
A maioria dos problemas em analytics pode ser resolvida em dois lugares.

**Nos dados.** Uma receita ou um dataflow junta objetos e calcula campos novos antes de alguém abrir um dashboard. O dataset chega quase pronto, então criar gráficos sobre ele é fácil.

**No dashboard.** Aqui você pode conectar dois datasets, escrever uma consulta à mão em SAQL ou usar bindings no JSON do dashboard.

O caminho do dashboard costuma ser mais rápido para a primeira versão. Você não precisa de acesso aos trabalhos de dados nem de uma nova execução. O preço vem depois: o segundo dashboard que precisa do mesmo número precisa do mesmo trabalho, e o terceiro também.

Uma regra simples: se a lógica é uma definição de negócio, como "cliente ativo", coloque nos dados. Se é só sobre como uma tela se comporta, coloque no dashboard.

Sua equipe também importa. Um especialista em dados e um designer de dashboards vão escolher de formas diferentes, e as duas respostas podem funcionar, desde que vocês concordem em uma.
