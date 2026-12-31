---
title: 'Configure a sincronização: campos, filtros e agenda'
nav: Campos, filtros, agenda
description: Abra Connect no Data Manager para ver os objetos sincronizados, filtre os grandes na origem e dê a cada conexão o próprio agendamento.
lang: pt
section: data-sync
number: 3
slug: how-to-set-filters-and-a-schedule
icon: calendar-clock
permalink: "/pt/data-sync/how-to-set-filters-and-a-schedule/"
video: Dll-NX8n5ys
start: 196.1
end: 388.8
moments:
- at: 196
  label: Ache o Connect no Data Manager
- at: 246
  label: Quais campos são sincronizados
- at: 273
  label: Filtre linhas na origem
- at: 320
  label: Execute agora ou mude o modo
- at: 339
  label: Agende cada conexão
questions:
- q: Um objeto tem 50 milhões de linhas e o dashboard precisa de dois anos. Onde você filtra?
  a: Nas configurações de sincronização do objeto, para que só essas linhas sejam copiadas. Todo dataset criado a partir da cópia recebe o filtro, então confirme que ninguém precisa de dados mais antigos.
- q: Um campo novo do Salesforce não aparece na sua receita. O que você confere?
  a: Confira se o campo está selecionado no objeto sincronizado e se a sincronização rodou depois. Depois confira se o Integration User tem acesso de leitura a ele.
---
Tudo sobre sincronização fica em **Connect** no Data Manager. A primeira conexão é a sua própria org do Salesforce. Conectores para outras fontes, como Redshift ou outra org, também são adicionados aqui.

**Campos.** Clique em um objeto para ver quais campos são copiados. O CRM Analytics copia só os que alguém pediu, não o objeto inteiro.

**Filtro.** Você pode adicionar um filtro a um objeto. Com 50 milhões de oportunidades e a necessidade de só este ano e o passado, o filtro pode reduzir isso para 10 milhões. Todo trabalho depois dele fica mais rápido.

**Modo.** Para cada objeto, você pode escolher completa ou incremental.

**Agendamento.** Cada conexão tem o próprio agendamento, então os dados do Salesforce podem sincronizar de hora em hora e os do data warehouse uma vez por noite.

Cuidado com o filtro. Ele vale para todos os datasets que usam esse objeto. Se depois um colega precisar de cinco anos de histórico, o dataset dele vai mostrar dois anos, sem aviso. Anote quais filtros você definiu e por quê.
