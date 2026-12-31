---
title: De quantos datasets base você precisa?
nav: Planeje os datasets base
description: Crie um dataset base para cada assunto, como oportunidades, casos ou contas. Veja por que um dataset único para tudo deixa registros de fora.
lang: pt
section: datasets
number: 13
slug: how-many-datasets-do-you-need
icon: layers
permalink: "/pt/datasets/how-many-datasets-do-you-need/"
video: y75FIZalPHU
start: 659.6
end: 868.2
moments:
- at: 659
  label: Um dataset para cada assunto
- at: 697
  label: Deixe o criador mostrar os níveis
- at: 740
  label: Exemplo com quatro objetos
- at: 791
  label: Contas sem oportunidades
- at: 833
  label: Adicione casos como quinto assunto
questions:
- q: Por que ter um dataset de contas se o de oportunidades já tem campos da conta?
  a: O dataset de oportunidades só conhece contas que têm oportunidade. Para contar todas as contas ou achar as sem negócios, você precisa de uma linha por conta.
- q: Sua org tem produtos, oportunidades, contas, usuários e casos. Quantos datasets base você planejaria?
  a: Até cinco, um para cada assunto sobre o qual as pessoas perguntam. Cada um traz campos dos pais. Crie só os que respondem a uma pergunta real.
---
Não tente colocar a org inteira em um dataset. Faça um dataset base para cada assunto e dê a cada um os campos pai que ele consegue alcançar.

Com produtos, oportunidades, contas e usuários, isso pode significar:

- **Produtos**, com campos de oportunidade, conta e usuário
- **Oportunidades**, com campos de conta e usuário
- **Contas**, sozinhas ou com o proprietário
- **Usuários**

Casos seriam o quinto, com campos de conta e proprietário.

Por que separar as contas se o dataset de oportunidades já as tem? Porque esse dataset contém só contas com pelo menos uma oportunidade. No dia em que alguém pedir todos os clientes, inclusive os que nunca compraram, ele não consegue responder.

Se você não conhece o modelo de dados, use o criador de datasets como um mapa. As relações que ele oferece são os pais. Se o objeto que você quer não é oferecido, você começou alto demais.

Nesta fase, não se preocupe em combinar assuntos. Decida depois se isso pertence a uma receita ou ao dashboard.
