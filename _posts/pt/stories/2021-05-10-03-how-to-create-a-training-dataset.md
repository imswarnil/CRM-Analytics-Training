---
title: Crie o dataset de treino a partir de um objeto do Salesforce
nav: Criar o dataset
description: 'Transforme um objeto sincronizado do Salesforce em um dataset de treino com uma receita curta: uma entrada, os campos necessários e uma saída. E confira.'
lang: pt
section: stories
number: 3
slug: how-to-create-a-training-dataset
icon: database-zap
permalink: "/pt/stories/how-to-create-a-training-dataset/"
video: yys0c9zPyj4
start: 441.9
end: 707.2
moments:
- at: 441
  label: Crie um dataset no Analytics Studio
- at: 463
  label: Por que uma receita
- at: 532
  label: Escolha o objeto sincronizado
- at: 571
  label: Escolha os campos
- at: 583
  label: Onde você adicionaria mais dados
- at: 637
  label: Adicione a saída e salve
questions:
- q: Você não recebe linhas de um objeto do Salesforce em uma receita. O que confere primeiro?
  a: Se o objeto está na sincronização de dados e se ela rodou. Uma receita que usa um objeto conectado lê a cópia sincronizada, não o objeto ao vivo.
- q: Quando um dataset de treino precisa de mais de um objeto?
  a: Quando os motivos do resultado estão guardados em outro lugar. Para prever um negócio, você pode precisar do setor da conta, do proprietário e do número de atividades, então junta tudo à oportunidade.
---
O CSV serviu para um primeiro teste. Desta vez os dados vêm de um objeto do Salesforce, porque a previsão vai voltar para o mesmo objeto depois.

1. Rode a sincronização de dados, para o CRM Analytics ter uma cópia nova do objeto.
2. No Analytics Studio, escolha **Create**, depois **Dataset**, e comece uma receita nova.
3. Selecione Daily Sales nos objetos conectados e mantenha os campos necessários. Um ID ou número de registro não ajuda um modelo.
4. Adicione um nó de saída e dê ao dataset um nome claro, por exemplo com o mês.
5. Salve e execute a receita. Olhe o trabalho no Data Manager até terminar.

Esta receita não tem passos entre a entrada e a saída, porque o exemplo é simples. Em um projeto real, o meio é onde está o trabalho: juntar contas e usuários ou adicionar uma flag para as semanas em que houve promoção.

Se o objeto estiver faltando ou vazio, confira a sincronização primeiro.
