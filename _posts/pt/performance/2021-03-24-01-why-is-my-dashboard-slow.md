---
title: Por que meu dashboard está lento?
description: Muitas consultas, bindings e filtros de lista deixam um dashboard lento. Saiba o que roda na abertura e cinco mudanças que aceleram o carregamento.
lang: pt
section: performance
number: 1
slug: why-is-my-dashboard-slow
nav: Por que está lento
icon: gauge
permalink: "/pt/performance/why-is-my-dashboard-slow/"
video: 7GnANeEAS60
start: 29.5
end: 168.2
moments:
- at: 29
  label: O que roda quando o dashboard abre
- at: 67
  label: Rede, computador e navegador
- at: 104
  label: Use menos consultas
- at: 122
  label: Divida o dashboard em páginas
- at: 136
  label: Filtros de lista com valor inicial
- at: 155
  label: Filtros globais antes de bindings
questions:
- q: Um dashboard leva 20 segundos para abrir. O que você muda primeiro?
  a: 'Encontre as consultas mais lentas e reduza quantas rodam ao mesmo tempo: junte consultas que só diferem na medida, mova gráficos para outras páginas e troque bindings por faceting ou fontes de dados conectadas.'
- q: Por que páginas deixam um dashboard mais rápido?
  a: Só as consultas da página na tela precisam rodar. As outras esperam até o usuário abrir a página delas.
- q: Por que bindings podem deixar um dashboard lento?
  a: Um binding precisa primeiro do resultado de outra consulta, então as consultas esperam umas pelas outras e não rodam lado a lado.
snippets:
- title: Uma consulta para três widgets de número
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate sum('Amount') as 'Total_Amount', avg('Amount') as 'Avg_Amount', count() as 'Deals';
links:
- title: 'Trailhead: técnicas avançadas de dashboard'
  url: https://trailhead.salesforce.com/content/learn/modules/advanced-dashboard-techniques
---
Quando um dashboard abre, muita coisa acontece ao mesmo tempo. Cada gráfico, número e lista tem uma consulta. Bindings esperam o resultado de outras consultas. Steps de Apex chamam código e esperam a resposta. Uma rede lenta ou um computador antigo pioram.

Estas mudanças normalmente ajudam mais:

1. **Compartilhe consultas.** Se você mostra valor total, valor médio e número de negócios, use uma consulta com três medidas e deixe três widgets lerem dela.
2. **Use páginas.** Só a página na tela precisa das consultas dela.
3. **Limite os filtros de lista.** Cada lista precisa da própria consulta. Uma lista com valor inicial faz as outras esperarem por esse valor.
4. **Prefira filtros globais.** Eles cortam os dados antes de o resto começar.
5. **Evite bindings quando puder.** O faceting funciona dentro de um dataset, e fontes de dados conectadas funcionam entre dois.

Não julgue a velocidade só no seu notebook. Peça a alguém que usa o dashboard para abrir no computador e na rede dele.
