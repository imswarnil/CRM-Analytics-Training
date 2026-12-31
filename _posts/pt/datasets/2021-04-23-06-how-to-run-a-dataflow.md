---
title: Execute um dataflow e corrija a primeira falha
nav: Rodar e corrigir
description: Acompanhe o trabalho do dataflow no Data Manager, adicione um campo esquecido e corrija o erro da primeira execução por objetos ainda vazios.
lang: pt
section: datasets
number: 6
slug: how-to-run-a-dataflow
icon: circle-play
permalink: "/pt/datasets/how-to-run-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1309
end: 1697
moments:
- at: 1309
  label: O que roda quando você cria
- at: 1369
  label: Adicione um campo esquecido
- at: 1435
  label: Acompanhe o trabalho
- at: 1474
  label: Corrija o erro da primeira execução
- at: 1584
  label: Ache o dataset novo
- at: 1671
  label: Qual trabalho roda primeiro
questions:
- q: Um dataflow falha porque um objeto não foi sincronizado. O que você faz?
  a: Rode a sincronização desse objeto pela conexão no Data Manager, espere terminar e inicie o dataflow de novo.
- q: Você adiciona um campo ao nó digest de um dataflow, mas ele falta no dataset. Por quê?
  a: Ou a mudança não foi repassada aos nós seguintes, ou o dataflow não foi atualizado e executado de novo. Um dataset só muda depois de uma execução bem-sucedida.
- q: Em que ordem você deve agendar os trabalhos?
  a: Primeiro a sincronização, depois as receitas ou dataflows que criam os datasets base, depois os que combinam esses datasets.
---
Criar um dataset no criador inicia o dataflow dele. O dataflow inteiro roda, não só a sua parte, então um compartilhado pode demorar mais do que você espera.

**Esqueceu um campo?** Abra o dataflow e ache o nó que lê o objeto. Adicione o campo, salve e aceite quando ele oferecer repassar o campo aos nós seguintes. Depois atualize o dataflow e execute de novo. Pular essa última execução é o motivo de muitos campos "faltando".

**A primeira execução falhou?** Em uma org de prática nova, o dataflow pode pedir objetos que nunca foram sincronizados. Vá à conexão no Data Manager, abra o menu dela e rode a sincronização à mão. (O vídeo chama essa área de Connect.) Depois inicie o dataflow de novo.

Acompanhe os dois trabalhos no monitor. Depois do sucesso, atualize o Analytics Studio e o dataset aparece.

Quando for agendar tudo isso, pense na ordem: sincronização, depois datasets base, depois tudo o que é criado sobre eles. Um trabalho que começa cedo demais trabalha com as linhas de ontem.
