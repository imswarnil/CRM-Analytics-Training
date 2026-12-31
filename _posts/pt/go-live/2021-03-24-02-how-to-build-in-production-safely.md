---
title: Crie na produção e guarde backups
nav: Criar na produção
description: Dá para criar dashboards na produção usando um app separado e um trabalho de dados separado. Guarde também cópias dos seus arquivos JSON.
lang: pt
section: go-live
number: 2
slug: how-to-build-in-production-safely
icon: archive
permalink: "/pt/go-live/how-to-build-in-production-safely/"
video: "-_XMAbPTbW4"
start: 124.1
end: 209.6
moments:
- at: 124
  label: É seguro criar na produção?
- at: 141
  label: Use um app separado
- at: 170
  label: Faça backup dos arquivos JSON
- at: 199
  label: Guarde versões
questions:
- q: Dá para desenvolver dashboards do CRM Analytics direto na produção?
  a: Sim, se as regras da empresa permitirem. Dashboards só leem dados, então um app privado e receitas separadas deixam seu trabalho longe dos usuários até ficar pronto.
- q: Como você recupera uma versão antiga de um dashboard?
  a: O CRM Analytics guarda versões anteriores de dashboards, lentes, receitas e dataflows, até 20 de cada. Você pode restaurar uma pelo histórico de versões, pela REST API ou pela Salesforce CLI.
links:
- title: 'Salesforce Developers: backup e restauração com a History API'
  url: https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-asset-history.html
---
Para código Apex, a resposta é sempre "crie em uma sandbox". Analytics é diferente, porque um dashboard lê dados e não os muda. Muitas equipes criam na produção, onde os dados são reais e completos.

É seguro com duas condições:

- Trabalhe em um **app separado** que só quem cria pode abrir.
- Use uma **receita ou dataflow separado**, para que um erro não quebre um dataset que as pessoas usam.

Quando o dashboard estiver pronto, mova para o app compartilhado. Se sua empresa tiver regras rígidas de publicação, use uma sandbox e implante.

**Backups.** Quando isso foi gravado, o conselho era baixar os arquivos do dataflow e salvar os dashboards com nomes novos. Hoje o CRM Analytics guarda até 20 versões anteriores de cada dashboard, lente, receita e dataflow. Esse histórico é apagado junto com o recurso, e não inclui o XMD de um dataset.

Então o velho hábito ainda é útil. Baixe o JSON antes de uma mudança grande e guarde fora da org.
