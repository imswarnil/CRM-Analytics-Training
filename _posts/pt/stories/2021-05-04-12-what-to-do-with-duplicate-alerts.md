---
title: 'Alertas de preditor forte e duplicatas: o que fazer'
nav: Preditor e duplicatas
description: 'Dois alertas pedem decisão: uma coluna que prevê o resultado bem demais e duas que dizem a mesma coisa. Veja como conferir cada uma e agir.'
lang: pt
section: stories
number: 12
slug: what-to-do-with-duplicate-alerts
icon: copy
permalink: "/pt/stories/what-to-do-with-duplicate-alerts/"
video: N1Z7GYS16Ug
start: 492.3
end: 716.6
moments:
- at: 492
  label: Uma coluna que sabe demais
- at: 512
  label: 'Exemplo: o motivo do churn'
- at: 525
  label: 35% para cidade não é problema
- at: 582
  label: Marque colunas sensíveis
- at: 609
  label: Promoção e desconto andam juntos
- at: 689
  label: Manter uma ou as duas?
questions:
- q: Um alerta de preditor forte mostra 99% para uma coluna. Do que você suspeita?
  a: Vazamento de dados. A coluna provavelmente é preenchida depois que o resultado é conhecido, ou calculada a partir dele, então vai estar vazia quando você precisar de uma previsão de verdade.
- q: Como duas colunas acabam virando duplicatas em dados de negócio?
  a: Muitas vezes por uma regra, por exemplo todo cupom tem 10% de desconto. Também pode ser um código e seu nome, ou um valor calculado de outra coluna.
---
**Preditor mais forte.** Este alerta diz que uma coluna sozinha conta muito sobre o resultado. Pense em um modelo de churn com o motivo do churn. O motivo só existe para clientes que saíram, então a coluna entrega a resposta e precisa sair.

Aqui o alerta é sobre a cidade, com 35%. A cidade é conhecida antes da venda, e 35% está longe de certeza. Então não há vazamento. Remova como teste se quiser e compare as duas versões.

**Duplicatas.** Este alerta diz que promoção e desconto se comportam do mesmo jeito. Talvez todo cupom venha com 10% de desconto. Aí o modelo não consegue dizer qual dos dois faz a diferença.

Pergunte ao negócio se há uma regra:

- **Sim, sempre o mesmo par.** Mantenha uma coluna.
- **Não, aconteceu por acaso.** Mantenha as duas e compare a qualidade do modelo com e sem.

Um alerta é uma pergunta, não uma ordem. A ferramenta vê números que se movem juntos, mas não sabe por quê.
