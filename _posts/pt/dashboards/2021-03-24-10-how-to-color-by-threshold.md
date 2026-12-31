---
title: 'Formatação condicional: vermelho, amarelo e verde'
nav: Vermelho, amarelo, verde
description: 'Configure a formatação condicional em um gauge: escolha a medida, divida em três faixas, escolha as cores e dê os nomes baixo, médio e alto.'
lang: pt
section: dashboards
number: 10
slug: how-to-color-by-threshold
icon: traffic-cone
permalink: "/pt/dashboards/how-to-color-by-threshold/"
video: 947dd51bXE4
start: 1.1
end: 100.2
moments:
- at: 1
  label: Por que colorir um número
- at: 15
  label: Escolha os dois limites
- at: 40
  label: 'Primeira faixa: abaixo de 26 milhões'
- at: 54
  label: Segunda faixa em amarelo
- at: 78
  label: Terceira faixa em verde
questions:
- q: O que você precisa saber antes de definir limites de cor?
  a: O que o negócio chama de bom e ruim, e quem decide isso. Cores sem limites combinados geram discussões e não ajudam ninguém a agir.
- q: Vermelho, amarelo e verde bastam para mostrar um status?
  a: Não para todos, porque algumas pessoas não distinguem vermelho de verde. Dê também a cada faixa um rótulo como baixo, médio e alto.
---
Um gauge diz 40 milhões. Isso é bom? A formatação condicional responde com uma cor.

1. Selecione o widget e abra **Conditional Formatting** (formatação condicional) nas propriedades.
2. Escolha a medida, aqui a soma do valor, e trabalhe com bins (faixas). Um bin é um intervalo de valores com cor própria.
3. Defina o primeiro bin como tudo abaixo de 26 milhões, pinte de vermelho e dê o rótulo "Low".
4. Adicione um segundo bin até 65 milhões, em amarelo, com o rótulo "Medium".
5. O último bin pega tudo acima. Deixe verde e dê o rótulo "High".
6. Salve.

Os rótulos valem o minuto a mais. Eles ajudam quem não vê a diferença entre vermelho e verde e explicam a cor a um usuário novo.

Os limites do vídeo são para praticar. Em um projeto real, peça-os ao dono da métrica.

Lembre também que os limites não seguem um filtro. Se 65 milhões é bom para a empresa toda, uma região vai ficar vermelha o ano inteiro.
