---
title: O que um mapa GeoJSON pode mostrar
nav: O que dá para mapear
description: 'Um arquivo GeoJSON adiciona suas próprias formas a um mapa do CRM Analytics: áreas de vendas, plantas, até assentos de estádio, e elas filtram outros gráficos.'
lang: pt
section: custom-maps
number: 1
slug: what-a-geojson-map-can-show
icon: map
permalink: "/pt/custom-maps/what-a-geojson-map-can-show/"
video: vE_KkxSHG7I
start: 13.1
end: 135.6
moments:
- at: 13
  label: Uma cidade com seus prédios
- at: 39
  label: Setores de estádio em que se clica
- at: 69
  label: De onde vêm os arquivos GeoJSON
- at: 97
  label: Transforme uma imagem em GeoJSON
questions:
- q: O que é um arquivo GeoJSON e por que um dashboard precisaria de um?
  a: É um arquivo de texto JSON que descreve formas pelas coordenadas. Você precisa de um quando os mapas prontos não têm suas áreas, como territórios de vendas, códigos postais ou os andares de um prédio.
- q: Um mapa personalizado pode filtrar os outros gráficos de um dashboard?
  a: Sim. É um gráfico de mapa normal, então um clique em uma forma pode filtrar os gráficos que participam do faceting.
links:
- title: 'Salesforce Developers Blog: como criar mapas próprios'
  url: https://developer.salesforce.com/blogs/2016/08/art-possible-building-custom-maps-wave
- title: 'geojson.io: desenhe e confira um arquivo GeoJSON'
  url: https://geojson.io/
---
O CRM Analytics tem mapas prontos de países e algumas regiões. Quando suas áreas não estão nessa lista, você pode trazer suas próprias formas em um arquivo GeoJSON.

GeoJSON é um formato de texto que descreve formas como listas de pontos. As formas não precisam ser terreno. Os exemplos aqui são prédios de uma cidade e os setores de um estádio. Qualquer coisa que você consiga desenhar como formas fechadas pode virar um mapa.

Um mapa personalizado se comporta como qualquer outro gráfico. Clique em um setor do estádio e os gráficos ao lado são filtrados para esse setor.

Muitos arquivos de países, regiões e códigos postais são gratuitos na web. Para uma planta particular, como um andar de escritório, você contorna a imagem em uma ferramenta de desenho e exporta. É uma habilidade à parte, e um ou dois dias de prática é normal.

Antes de gastar esse tempo, pergunte se o lugar realmente ajuda quem lê. Se ninguém pergunta "onde", um gráfico de barras é mais fácil de ler.
