---
title: 'Lookup ou left join: qual usar?'
nav: Lookup ou left join
description: Um lookup nunca adiciona linhas; um left join pode. Saiba quando os dois dão o mesmo resultado e o que muda se você trocar os lados.
lang: pt
section: datasets
number: 16
slug: lookup-or-left-join
icon: git-compare
permalink: "/pt/datasets/lookup-or-left-join/"
video: y75FIZalPHU
start: 1370.5
end: 1628.9
moments:
- at: 1370
  label: Lookup de oportunidades para casos
- at: 1402
  label: O segundo caso fica de fora
- at: 1468
  label: Quando um left join dá o mesmo
- at: 1542
  label: Troque os dois lados
- at: 1608
  label: Saiba quem é esquerda e direita
questions:
- q: Qual é a diferença entre um lookup e um left join em uma receita?
  a: Os dois mantêm todas as linhas da esquerda. Um lookup adiciona no máximo uma correspondência a cada linha, então a contagem continua igual. Um left join devolve todas as correspondências e pode repetir linhas.
- q: Quando um lookup e um left join dão o mesmo resultado?
  a: Quando a chave é única no lado direito. Por exemplo, cada oportunidade tem uma conta, então os dois devolvem uma linha por oportunidade.
- q: Como conferir que um join não repetiu linhas?
  a: Compare a contagem de linhas antes e depois, ou compare a contagem de linhas com a contagem única do ID no dataset novo.
---
Tanto um lookup quanto um left join mantêm todas as linhas da esquerda. Eles diferem quando o lado direito tem mais de uma correspondência.

Um **lookup** de oportunidades para casos devolve quatro linhas para quatro oportunidades. Cada uma recebe no máximo um caso. O segundo caso da conta fica de fora, e você não deve contar que um específico seja escolhido. Seus valores estão certos, mas os casos estão incompletos.

Um **left join** devolve todos os casos e repete oportunidades para caber.

Se o lado direito tem uma correspondência para cada chave, os dois concordam. Oportunidade para conta é assim. Inverta, com a conta à esquerda, e um left join repete toda conta que tem várias oportunidades. Contar contas agora dá um número alto demais.

Para adicionar campos do pai, escolha o lookup. Se a chave do pai não for tão única quanto você pensava, um lookup ainda protege sua contagem de linhas, e um left join não.

Antes de qualquer join, diga o que uma linha significa de cada lado.
