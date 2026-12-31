---
title: Como instalar o app Sales Analytics a partir de um modelo
nav: Instalar Sales Analytics
description: 'Crie o app Sales Analytics em uma org de prática: abra os modelos, passe na verificação, escolha Basic ou Custom e espere os dados carregarem.'
lang: pt
section: apps
number: 2
slug: how-to-install-sales-analytics
icon: download
permalink: "/pt/apps/how-to-install-sales-analytics/"
video: VpHRUao0AF0
start: 170.7
end: 311.0
moments:
- at: 170
  label: Crie um app a partir de um modelo
- at: 212
  label: Leia a visão geral
- at: 236
  label: Um dashboard que vale copiar
- at: 250
  label: A verificação da org
- at: 262
  label: Basic ou Custom
- at: 286
  label: Dê um nome e espere
questions:
- q: Qual é a diferença entre Basic e Custom ao criar o app de vendas?
  a: Basic usa as configurações padrão e não pergunta mais nada. Custom abre um assistente em que você escolhe os objetos, campos e opções que combinam com sua org.
- q: Um app criado a partir de um modelo falha durante a criação. O que você confere?
  a: Leia a mensagem no log de criação ou no e-mail. Uma causa comum é o Integration User não conseguir ler um campo que o modelo precisa, ou a org não ter os dados exigidos.
links:
- title: 'Trailhead: criar apps do CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
Você precisa do app de vendas para alguns exercícios mais à frente, então instale na sua org de prática.

1. No Analytics Studio, escolha **Create** (criar) e depois **App**.
2. Desta vez, escolha um modelo em vez de um app em branco: **Sales Analytics**.
3. Leia a visão geral. Ela lista os objetos usados e mostra os dashboards que você vai receber.
4. Deixe ele verificar sua org. Uma org Developer grátis tem os campos padrão e normalmente passa.
5. Escolha **Basic** para praticar. **Custom** pergunta quais objetos e campos você usa, e é a melhor escolha em uma org real.
6. Dê um nome ao app e crie.

A criação roda em segundo plano. Ela monta muitos datasets e dashboards.

Enquanto espera, veja a prévia do dashboard principal: números-chave com pequenos gráficos em cima, links para páginas de detalhe embaixo. Ele se lê como uma página da web, e é um layout que você pode copiar.

Em uma org de empresa, faça isso primeiro em uma sandbox. Os dados novos contam para os seus limites.
