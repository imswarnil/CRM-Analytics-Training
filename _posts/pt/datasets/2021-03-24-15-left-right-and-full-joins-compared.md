---
title: Left, right e full outer join comparados
nav: Left, right e full joins
description: Veja quais registros ficam e quais se repetem em um left, right e full outer join, com as mesmas quatro oportunidades e três casos.
lang: pt
section: datasets
number: 15
slug: left-right-and-full-joins-compared
icon: blend
permalink: "/pt/datasets/left-right-and-full-joins-compared/"
video: y75FIZalPHU
start: 1202.3
end: 1370.1
moments:
- at: 1202
  label: Left join mantém o lado esquerdo
- at: 1248
  label: As correspondências ainda se repetem
- at: 1278
  label: Right join pelo outro lado
- at: 1310
  label: Full outer join mantém tudo
- at: 1351
  label: Trabalho extra nos seus gráficos
questions:
- q: Qual é a diferença entre um left join e um full outer join?
  a: Um left join mantém todas as linhas da esquerda e só as correspondentes da direita. Um full outer join também mantém as linhas da direita sem correspondência.
- q: Um left join pode devolver mais linhas que a tabela da esquerda?
  a: Sim. Se uma chave da esquerda corresponde a várias linhas da direita, a linha da esquerda se repete uma vez para cada correspondência.
links:
- title: 'Ateko: guia de joins para iniciantes no CRM Analytics'
  url: https://cloudkettle.com/?p=17023
---
Esses três tipos de join diferem nos registros sem correspondência que mantêm. O exemplo é o mesmo de antes: quatro oportunidades, três casos e só a conta 1 dos dois lados.

- **Left join**: as quatro oportunidades ficam. As duas da conta 1 aparecem duas vezes por causa dos dois casos, então são seis linhas. As duas sem caso têm os campos de caso vazios.
- **Right join**: os três casos ficam. Isso dá cinco linhas: os quatro pares e o caso sem oportunidade.
- **Full outer join**: nada se perde. São sete linhas: os quatro pares, duas oportunidades sem caso e um caso sem oportunidade.

Um right join é o mesmo que um left join com as duas entradas trocadas. Muitas equipes usam só left joins, porque são mais fáceis de ler.

"Mantém todos os registros" não quer dizer "mantém cada registro uma vez". Em todas as versões os pares da conta 1 se repetem, então uma soma simples do valor fica alta demais. Quem montar o gráfico precisa saber disso.
