---
title: Dois sinais de alerta depois de adicionar colunas
nav: Sinais de alerta
description: Um tempo de execução muito maior e efeitos que trocam de sinal mostram que há algo errado nas colunas novas. Saiba o que comparar entre duas histórias.
lang: pt
section: advanced-models
number: 5
slug: which-warning-signs-to-check
icon: bell-ring
permalink: "/pt/advanced-models/which-warning-signs-to-check/"
video: OIrIw3kVJ9c
start: 622.7
end: 716.2
moments:
- at: 622
  label: A execução demora muito mais
- at: 661
  label: O principal insight é o mesmo
- at: 674
  label: A Alemanha passa de positivo a negativo
- at: 699
  label: Quando uma mudança é normal
questions:
- q: Um coeficiente troca de sinal quando você adiciona uma coluna. O que isso sugere?
  a: A coluna nova provavelmente divide informação com a antiga, então o modelo repartiu o efeito entre elas. Confira o quanto as duas estão relacionadas antes de confiar em qualquer número.
- q: Por que uma história com três colunas a mais olha muito mais que três coisas novas?
  a: Ela também testa pares. Cada coluna nova é combinada com todas as outras, então o número de efeitos possíveis cresce rápido.
---
A segunda história tem só três colunas a mais, mas demora muito mais para terminar. Esse é o primeiro alerta.

Um pouco mais de tempo é esperado. O Einstein Discovery também testa cada coluna nova junto com cada antiga, o que soma muitas combinações. Um salto muito grande depois de uma mudança pequena é diferente, e significa que você deve ler a história com cuidado.

O segundo alerta está nos números. A região continua sendo o principal insight, com os mesmos 2,1%, então as colunas novas não são mais fortes que o que você tinha. Mas o efeito da Alemanha sozinha era cerca de +2 antes, e agora é -3,6.

Efeitos podem mudar quando uma coluna melhor explica a mesma coisa. Uma pequena mudança tudo bem. Passar de positivo para negativo não é algo para ignorar.

Um hábito simples ajuda aqui: deixe a história antiga aberta ao lado da nova. Compare o tempo de execução, a ordem dos insights e dois ou três efeitos que você já conhece. Depois procure a causa.
