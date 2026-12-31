---
title: 'Exercício Titanic: carregue o CSV e confira os dados'
nav: Carregue o Titanic
description: Carregue o CSV do Titanic no CRM Analytics, defina os tipos de campo certos e confira se os dois resultados têm linhas suficientes antes da história.
lang: pt
section: einstein-discovery
number: 15
slug: how-to-load-the-titanic-data
icon: ship
permalink: "/pt/einstein-discovery/how-to-load-the-titanic-data/"
video: ihmdSFf7-6Y
start: 4.1
end: 340.7
moments:
- at: 4
  label: Pegue o arquivo do Titanic
- at: 43
  label: Crie um dataset a partir do CSV
- at: 100
  label: O resultado como texto
- at: 145
  label: Números que são só rótulos
- at: 240
  label: Explore antes da história
- at: 268
  label: O resultado está equilibrado?
questions:
- q: Por que a classe do passageiro, 1, 2 ou 3, deve ser uma dimensão?
  a: É um rótulo. Somar classes ou tirar a média não significa nada. O mesmo vale para códigos postais.
- q: O que é um dataset desbalanceado, e por que é um problema?
  a: Um resultado é muito raro, por exemplo 10 de 887 linhas. O modelo tem pouco para aprender e pode parecer preciso só por sempre prever o resultado comum.
links:
- title: 'Stanford CS109: dataset do Titanic com 887 passageiros'
  url: https://web.stanford.edu/class/archive/cs/cs109/cs109.1166/problem12.html
---
Este exercício usa uma lista pública de passageiros do Titanic. A pergunta: quem tinha mais chance de sobreviver?

1. No Analytics Studio, crie um dataset e escolha o arquivo CSV.
2. Olhe **Survived**. No arquivo bruto é 0 ou 1. Mude para No e Yes no CSV antes, para ser lido como texto com dois valores.
3. Faça de **Pclass** uma dimensão. Os números 1, 2 e 3 são nomes de classes.
4. Mantenha o número de parentes e a tarifa como medidas.
5. Envie o arquivo.

O vídeo também faz da idade uma dimensão. Você pode deixá-la como número, e aí o Einstein Discovery coloca as idades em faixas.

Depois, explore o dataset antes de criar qualquer coisa. Agrupe por Survived: 545 passageiros morreram e 342 sobreviveram, então os dois resultados têm linhas suficientes. Veja também sexo e classe.

O erro comum é confiar nos tipos de campo que o upload sugere. Ele vê dígitos e cria uma medida, até para um código postal.
