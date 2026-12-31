---
title: Adicione o cartão Einstein Predictions a um registro
nav: Cartão na página
description: Coloque o componente Einstein Predictions em uma página Lightning, escolha a previsão certa e mostre a um grupo de teste antes de todos.
lang: pt
section: deploy-predictions
number: 10
slug: how-to-add-the-card-to-a-record-page
icon: panel-right
permalink: "/pt/deploy-predictions/how-to-add-the-card-to-a-record-page/"
video: yS1hQtdjGr4
start: 1916.8
end: 2110.5
moments:
- at: 1916
  label: O que o usuário final vai ver
- at: 1945
  label: Abra um registro Daily Sales
- at: 1972
  label: Edite a página
- at: 1997
  label: Ache o componente
- at: 2010
  label: Escolha a previsão
- at: 2025
  label: A pontuação aparece na hora
- at: 2078
  label: Mostre a alguns usuários primeiro
questions:
- q: Você adiciona o componente Einstein Predictions, mas não acha sua previsão. O que confere?
  a: A previsão precisa estar implantada no mesmo objeto da página. Uma implantada sem objeto não aparece ali. Confira também se está ativada no Model Manager.
- q: Como testar uma previsão com dez usuários antes do lançamento?
  a: Defina a visibilidade do componente na página Lightning, por exemplo com uma permissão personalizada ou um perfil. Os demais veem a página sem o cartão.
links:
- title: 'Trailhead: preveja e melhore resultados'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
A previsão está implantada, mas os usuários ainda não a veem. Um administrador a adiciona à página.

1. Abra qualquer registro Daily Sales. Se a lista estiver vazia, mude a visão de vistos recentemente para todos os registros.
2. Clique no ícone de engrenagem e escolha **Edit Page**.
3. Arraste **Einstein Predictions** para a página.
4. Nas propriedades à direita, escolha a previsão. Confira o nome, porque várias podem ser parecidas.
5. Salve e ative a página se o Salesforce pedir.

O cartão mostra uma pontuação na hora, com motivos e sugestões. Ele calcula quando a página abre. Não é o mesmo que o campo guardado, que é preenchido de outro jeito.

Não tem certeza de que o modelo está pronto? Use as configurações de visibilidade do componente e mostre a poucas pessoas. Isso costuma se chamar dark launch (lançamento discreto). Você recolhe opiniões e acompanha a precisão, enquanto ninguém mais muda o trabalho por causa de um número em que você ainda não confia.
