---
title: Criador de datasets, passo a passo
nav: Usar o criador
description: 'Crie um dataset de oportunidades com dados de conta e proprietário no criador de datasets: escolha o dataflow, adicione relações e campos.'
lang: pt
section: datasets
number: 5
slug: how-to-use-the-dataset-builder
icon: list-plus
permalink: "/pt/datasets/how-to-use-the-dataset-builder/"
video: "-0mp2mUjyVI"
start: 943.9
end: 1309.2
moments:
- at: 943
  label: Comece pelos dados do Salesforce
- at: 974
  label: Escolha o dataflow
- at: 1044
  label: Comece em Opportunity
- at: 1075
  label: Adicione Account e Owner
- at: 1113
  label: O que acontece se começar em Account
- at: 1192
  label: Escolha os campos
questions:
- q: Depois de usar o criador de datasets, onde ficam os passos?
  a: No dataflow que você escolheu no começo, como nós que extraem cada objeto, fazem augment dos campos relacionados e registram o dataset.
- q: Por que Account não oferece Opportunity como relação no criador de datasets?
  a: O criador segue lookups do filho para o pai. Opportunity aponta para Account, então dá para ir de Opportunity a Account, mas não o contrário.
---
Este é o caminho para um primeiro dataset de oportunidades:

1. Escolha **Create**, **Dataset** e depois **Salesforce Data**.
2. Dê um nome e escolha um dataflow. O padrão serve para praticar. Em uma org real, use um cujo agendamento você conheça.
3. Selecione **Opportunity** como primeiro objeto.
4. Use o sinal de mais no nó, abra as relações e junte **Account** e o usuário **Owner**.
5. Use o sinal de mais em cada nó de novo para adicionar campos: valor, estágio, datas e nome da oportunidade, nome, tipo e setor da conta, nome completo e foto do usuário.
6. Escolha **Next**, selecione o app e crie o dataset.

O criador leu as chaves do join no Salesforce.

Cada linha continua sendo uma oportunidade, porque toda oportunidade tem uma única conta e um único proprietário. Tente o mesmo começando por Account, e Opportunity nem aparece na lista.

Confira seus campos antes de apertar Next. Não dá para voltar a esta tela depois; mudanças posteriores são feitas no dataflow.
