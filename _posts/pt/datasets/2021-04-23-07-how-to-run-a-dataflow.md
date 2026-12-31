---
title: Execute um dataflow e corrija a primeira falha
nav: Rodar e corrigir
description: Acompanhe o trabalho do dataflow no Data Manager, corrija o erro da primeira execução quando os objetos sincronizados estão vazios e agende em ordem.
lang: pt
section: datasets
number: 7
slug: how-to-run-a-dataflow
icon: circle-play
permalink: "/pt/datasets/how-to-run-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1442.1
end: 1697.5
moments:
- at: 1442
  label: Acompanhe o trabalho
- at: 1474
  label: Corrija o erro da primeira execução
- at: 1589
  label: Ache o dataset novo
- at: 1671
  label: Qual trabalho roda primeiro
questions:
- q: Um dataflow falha porque um objeto não foi sincronizado. O que você faz?
  a: Rode a sincronização desse objeto pela conexão no Data Manager, espere terminar e inicie o dataflow de novo.
- q: Em que ordem você deve agendar os trabalhos?
  a: Primeiro a sincronização, depois as receitas ou dataflows que criam os datasets base, depois os que combinam esses datasets.
---
Depois que você cria um dataset no criador, um trabalho de dataflow o monta. Acompanhe esse trabalho no monitor do Data Manager.

**A primeira execução falhou?** Em uma org de prática nova, o dataflow padrão pode pedir objetos que nunca foram sincronizados. Vá à conexão no Data Manager, abra o menu dela e rode a sincronização à mão. (O vídeo chama essa área de Connect.) Depois inicie o dataflow de novo.

Depois do sucesso, volte ao Analytics Studio, atualize a página ou busque o nome, e o dataset aparece.

O criador de datasets é um bom começo enquanto o produto é novo para você. Ele mostra como os objetos se relacionam, e o objeto que você escolhe primeiro vem do assunto do dataset.

Quando for agendar tudo isso, pense na ordem: sincronização, depois datasets base, depois tudo o que é criado sobre eles. Um trabalho que começa cedo demais trabalha com as linhas de ontem.
