---
title: Explore seus dados antes de criar um modelo
nav: Explore os dados antes
description: Abra o dataset em uma lente antes de treinar. Veja o número de linhas por valor, mude para médias e anote o que encontrar para testar depois.
lang: pt
section: stories
number: 4
slug: why-explore-your-data-first
icon: telescope
permalink: "/pt/stories/why-explore-your-data-first/"
video: yys0c9zPyj4
start: 707.0
end: 1009.7
moments:
- at: 707
  label: Abra o dataset como lente
- at: 802
  label: Mude para a quantidade média
- at: 855
  label: Novembro e dezembro são altos
- at: 886
  label: Duas cidades se destacam
- at: 898
  label: Mail-in é comum e fraco
- at: 980
  label: O que um olhar rápido revela
questions:
- q: Por que olhar a média e a contagem de linhas juntas?
  a: A média mostra qual grupo vai bem, e a contagem mostra quanto dado há por trás. Uma média alta de um punhado de linhas é evidência fraca.
- q: Seus dados de treino estão perfeitamente iguais em todas as categorias. Isso é normal?
  a: Não. Dados reais são desiguais, então dados iguais muitas vezes foram feitos para demonstração ou já amostrados. Pergunte de onde vêm antes de confiar nos resultados.
---
Clique no dataset para abri-lo como lente. Cinco minutos aqui poupam horas depois.

**Primeiro, conte as linhas.** São cerca de 30.000. Agrupe por cidade, item, desconto e mês. Cada valor tem um número parecido de linhas, o que é sinal de dados de demonstração. Dados reais são bem menos arrumados.

**Depois mude a medida para a quantidade diária média.** Uma soma só mostraria quem tem mais linhas. Agora você vê diferenças:

- Novembro e dezembro estão bem acima dos outros meses.
- Boston e San Francisco superam as outras cidades, com o mesmo número de linhas.
- Os descontos parecem quase iguais.
- Promoções mail-in são mais da metade das linhas, cerca de 17.000, e têm a menor média.

As pessoas do negócio podem já saber desses fatos. O que normalmente não sabem dizer é o porquê. Anote suas perguntas e guarde para o modelo.

Olhe também os campos de sim ou não. Se quase todas as linhas têm a mesma resposta, o modelo tem pouco para aprender com eles.
