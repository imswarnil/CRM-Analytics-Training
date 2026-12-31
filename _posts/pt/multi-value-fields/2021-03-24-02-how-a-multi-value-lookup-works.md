---
title: Como um lookup de vários valores traz dados filhos
nav: Como funciona
description: 'Um lookup multivalor leva os registros filhos até o pai: números são somados e textos viram uma lista. Veja quais campos vale a pena trazer.'
lang: pt
section: multi-value-fields
number: 2
slug: how-a-multi-value-lookup-works
icon: combine
permalink: "/pt/multi-value-fields/how-a-multi-value-lookup-works/"
video: pjW57Q8pi70
start: 103.5
end: 278.8
moments:
- at: 103
  label: Leve detalhes para um nível acima
- at: 148
  label: Muitas linhas viram uma
- at: 164
  label: Texto é listado, números são somados
- at: 222
  label: Campos que enganam
- at: 250
  label: Quando usar
questions:
- q: O que acontece com números e textos em um lookup de vários valores?
  a: Os números das linhas correspondentes são somados em um valor. Os textos são mantidos juntos como um campo multivalor.
- q: Por que você não deve trazer um preço unitário com um lookup de vários valores?
  a: Os preços de todos os produtos seriam somados, e essa soma não significa nada. Traga só números que podem ser somados, como valor ou quantidade.
links:
- title: 'Salesforce Developers: limite os campos multivalor'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-performance-multivalue-fields.html
---
Um lookup normal sobe. Você começa nos produtos, o detalhe, e adiciona campos da oportunidade, o pai. Um lookup de vários valores vai no sentido contrário: você começa na oportunidade e adiciona algo dos produtos dela.

Uma oportunidade pode ter muitos produtos, então muitas linhas precisam virar uma. É isto que acontece:

- **Números são somados.** Três valores de produtos viram um total.
- **Textos são reunidos.** Três nomes de produtos viram um campo com três valores.
- **Datas** não dão resultado útil, então deixe de fora.

Você mantém uma linha por oportunidade e ganha um total vindo de baixo. Muitas vezes isso poupa um segundo dataset no dashboard.

Escolha os números com cuidado. O valor total faz sentido. O preço unitário não, porque três preços somados não descrevem nada, e mesmo assim parece um número de verdade no dataset.

Use o texto reunido só para filtros. O próprio conselho da Salesforce é não agrupar por um campo multivalor, porque é lento e o resultado não é definido.
