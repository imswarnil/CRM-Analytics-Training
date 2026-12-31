---
title: Snapshots de dados para ver tendências ao longo do tempo
nav: Snapshots e tendências
description: O Salesforce guarda quase sempre como o registro está hoje. Salve uma cópia datada por dia ou semana e mostre como o pipeline mudou com o tempo.
lang: pt
section: apps
number: 3
slug: how-snapshots-show-trends
icon: camera
permalink: "/pt/apps/how-snapshots-show-trends/"
video: VpHRUao0AF0
start: 311.8
end: 380.2
moments:
- at: 311
  label: Experimente os apps
- at: 326
  label: O que um snapshot faz
- at: 340
  label: Snapshot de um dataset ou de um objeto
questions:
- q: Por que você precisa de snapshots para mostrar tendências de pipeline?
  a: O registro da oportunidade guarda só o valor e o estágio atuais. Uma cópia datada de cada dia ou semana permite comparar antes e agora, mesmo em campos sem rastreamento de histórico.
- q: Como você cria um snapshot sem um modelo?
  a: Use uma receita que lê as linhas atuais, adiciona a data da execução, anexa às linhas salvas antes e grava de volta no mesmo dataset. Agende para rodar todo dia ou toda semana.
- q: Qual é o principal risco de snapshots diários?
  a: O crescimento de linhas. 50.000 negócios abertos copiados todo dia passam de 18 milhões de linhas em um ano. Copie só as linhas e os campos necessários, escolha semanal se bastar e remova datas antigas.
---
Peça ao Salesforce o pipeline do mês passado e você tem um problema. A oportunidade mostra o valor e o estágio de hoje, e o valor de ontem quase sempre já se perdeu.

Um snapshot resolve isso. Você salva uma cópia das linhas em um horário programado, cada uma com sua data. Depois de algumas semanas, dá para comparar quaisquer duas datas e traçar uma linha entre elas.

O vídeo mostra um modelo para isso, o Snapshot Analytics. Ele pode copiar um dataset existente, ou partir de um objeto do Salesforce e incluir objetos relacionados até três níveis. Se sua org não oferecer, uma receita agendada que anexa ao próprio dataset faz o mesmo trabalho.

Comece cedo. Um snapshot não recupera o passado, então o histórico começa no dia em que você liga.

Depois, mantenha pequeno. Cada execução soma linhas, então escolha os negócios abertos e um punhado de campos. E sempre filtre o gráfico por uma data, senão você vai somar o mesmo negócio uma vez para cada cópia.
