---
title: Planeje uma previsão de churn de clientes passo a passo
nav: 'Exemplo: churn'
description: 'Use as seis perguntas de planejamento no churn de clientes: defina a flag, a janela de tempo, o nível da linha, o histórico e as entradas a evitar.'
lang: pt
section: einstein-discovery
number: 7
slug: how-to-plan-a-churn-prediction
icon: user-minus
permalink: "/pt/einstein-discovery/how-to-plan-a-churn-prediction/"
video: 8j8znCSR_SU
start: 4.4
end: 127.6
moments:
- at: 4
  label: O problema e a flag
- at: 17
  label: Todo cliente sai um dia
- at: 45
  label: Use uma janela de tempo
- at: 57
  label: Uma linha por cliente
- at: 82
  label: Deixe de fora o motivo do churn
questions:
- q: Como você definiria uma flag de churn para uma previsão?
  a: Ligue a um período, por exemplo "parou de comprar em até 12 meses". Assim todo cliente é julgado pela mesma regra.
- q: O que é um alerta de indicador forte no Einstein Discovery?
  a: Ele diz que uma entrada explica quase todo o resultado. Muitas vezes esse campo foi preenchido depois do fato, então confira e normalmente remova.
---
Aqui estão as seis perguntas de planejamento de novo, agora com respostas reais para um projeto de churn.

- **Problema:** queremos que menos clientes saiam.
- **Variável:** uma flag que é verdadeira quando um cliente parou de fazer negócio com a gente.
- **Ponto fraco:** cedo ou tarde todo mundo para. Então coloque uma janela, por exemplo de um, dois ou três anos, e conte só os clientes que saíram dentro dela.
- **Nível da linha:** cada linha é um cliente.
- **Histórico:** escolha quantos anos carregar e confira se combinam com a janela.
- **Entradas:** campos que podiam ser conhecidos antes de o cliente sair.

A armadilha é o motivo do churn. Ele só tem valor para clientes que já saíram, então entrega a resposta. O Einstein Discovery costuma perceber e mostra um alerta sobre um indicador forte, mas é melhor você mesmo remover um campo assim.

Tudo isso cabe em uma reunião curta. Faça antes de carregar qualquer dado, porque mudar a definição depois significa criar o dataset de novo.
