---
title: Por que páginas de dashboard carregam mais rápido
nav: Por que usar páginas
description: Páginas dividem um dashboard para que só rodem as consultas da página aberta. Veja quando usar e o limite de 20 páginas.
lang: pt
section: dashboard-pages
number: 1
slug: why-pages-are-faster
icon: gauge
permalink: "/pt/dashboard-pages/why-pages-are-faster/"
video: eBN3EyA-wN8
start: 4.3
end: 97.1
moments:
- at: 4
  label: As consultas rodam página por página
- at: 44
  label: Mostre e esconda widgets
- at: 56
  label: O limite de 20 páginas
questions:
- q: Um dashboard com 40 consultas abre devagar. Como as páginas podem ajudar?
  a: Mova para outras páginas os widgets que não são necessários no início. Só as consultas da página visível rodam na abertura, então a primeira página tem menos para esperar.
- q: O que dá para fazer com páginas além de dividir um dashboard longo?
  a: Você pode simular mostrar e esconder. Duas páginas com o mesmo layout, uma com tabela e outra sem, parecem um único dashboard que abre e fecha a tabela.
---
Uma página de dashboard funciona como uma aba dentro de um dashboard. Há dois bons motivos para usar páginas.

**Velocidade.** Todo gráfico, tabela e número tem uma consulta por trás. Com 40 consultas em uma página, todas começam quando o dashboard abre. Coloque 15 na primeira e 25 na segunda, e quem abre o dashboard espera só pelas 15 primeiras.

**Mostrar e esconder.** As páginas também podem funcionar como dois estados da mesma tela. Uma página tem a tabela de detalhes, a outra não, e um botão alterna entre elas. Para o usuário, parece um dashboard que muda.

Um dashboard pode ter até 20 páginas. É um limite, não uma meta. Se você precisa de muito mais, o conteúdo provavelmente responde a várias perguntas diferentes e deveria ser vários dashboards ligados entre si.

Coloque na primeira página o que as pessoas precisam todo dia. Os detalhes podem esperar em uma página que só se abre quando alguém pede.
