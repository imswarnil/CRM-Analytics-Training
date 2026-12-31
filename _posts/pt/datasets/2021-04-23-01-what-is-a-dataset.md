---
title: O que é um dataset?
nav: O que é um dataset?
description: Um dataset é uma cópia compactada de registros relacionados, feita para responder rápido. Veja o que entra nele e por que criá-lo antes do dashboard.
lang: pt
section: datasets
number: 1
slug: what-is-a-dataset
icon: table-2
permalink: "/pt/datasets/what-is-a-dataset/"
video: "-0mp2mUjyVI"
start: 3.7
end: 114.4
moments:
- at: 3
  label: Por que os dados são copiados antes
- at: 46
  label: Objetos relacionados em um só lugar
- at: 90
  label: Como os dados são guardados
questions:
- q: O que é um dataset no CRM Analytics?
  a: Uma cópia de dados armazenada e desnormalizada, muitas vezes de vários objetos relacionados. É compactada e indexada para que lentes e dashboards consultem muitas linhas rapidamente.
- q: Um dataset mostra dados do Salesforce ao vivo?
  a: Não. Ele mostra os dados da última execução da receita ou do dataflow que o cria. Use uma conexão ao vivo ou uma consulta direta ao Salesforce quando um widget precisar de registros atuais.
---
Um dataset é onde o CRM Analytics guarda os dados por trás dos seus gráficos. Em vez de ler os registros do Salesforce cada vez que alguém abre um dashboard, ele lê essa cópia preparada.

Um dataset normalmente atende um assunto. Pense em oportunidades: cada linha guarda a oportunidade, e ao lado você guarda detalhes de objetos relacionados, como o nome da conta, o setor dela e o proprietário. O Salesforce mantém isso em três tabelas. O dataset coloca tudo lado a lado, então um gráfico pode agrupar valores por setor sem juntar nada.

O armazenamento é compactado e indexado, por isso grandes volumes ainda respondem rápido. Você não precisa saber o funcionamento interno para usar.

Conexões ao vivo e consultas diretas também existem, para widgets que precisam mostrar o estado atual. Na maior parte do trabalho, você vai criar datasets.

O que vale lembrar: é uma cópia. Se um número parecer antigo, confira quando o dataset foi atualizado pela última vez antes de duvidar do gráfico.
