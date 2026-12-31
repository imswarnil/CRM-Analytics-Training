---
title: Como escolher o objeto raiz de um dataset
nav: Objeto raiz
description: O objeto raiz decide o que uma linha do dataset significa. Comece pelo objeto mais detalhado e faça lookup para os pais dele.
lang: pt
section: technical-terms
number: 1
slug: how-to-choose-the-root-object
icon: git-branch
permalink: "/pt/technical-terms/how-to-choose-the-root-object/"
video: gIba679YfL0
start: 33.3
end: 137.8
moments:
- at: 33
  label: Sobre o que é este dataset?
- at: 57
  label: Traga os campos de lookup
- at: 98
  label: A raiz decide a granularidade
- at: 124
  label: Quando você não acha um objeto
questions:
- q: O que significa a granularidade de um dataset?
  a: É o que uma linha representa, por exemplo uma oportunidade ou uma linha de produto. O objeto raiz a define, e toda contagem e soma depende dela.
- q: Você começa um dataset em Account e não consegue adicionar Opportunity. O que deu errado?
  a: Você começou alto demais. As relações são seguidas do filho para o pai, então comece em Opportunity e traga os campos da conta.
---
Antes de criar um dataset, complete uma frase: "Uma linha deste dataset é um(a) ...". A palavra no fim é o seu objeto raiz.

Se a pergunta de negócio é sobre oportunidades, a raiz é Opportunity. Se é sobre o que foi vendido, a raiz é o produto da oportunidade. A partir da raiz, você faz lookup para os pais e adiciona os campos deles, como o nome da conta, o setor e o proprietário.

Isso dá a **granularidade**, o nível de detalhe. É difícil mudar depois, porque todo gráfico criado sobre o dataset depende dela.

Um sinal útil: você começa em Account e não acha Opportunity na lista. A lista mostra só os pais do objeto que você escolheu. Você começou alto demais, então volte e comece pelo objeto mais baixo.

Adicione agora os campos de lookup que você espera precisar. Você pode adicionar um campo depois na receita ou no dataflow, mas quem monta o dashboard nem sempre tem acesso a eles.
