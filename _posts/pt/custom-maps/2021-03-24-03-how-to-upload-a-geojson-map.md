---
title: Envie um mapa GeoJSON para um gráfico
nav: Enviar o GeoJSON
description: Adicione um GeoJSON como tipo de mapa personalizado no painel de formatação, enquadre a área e resolva a falta do sinal de mais ou formas vazias.
lang: pt
section: custom-maps
number: 3
slug: how-to-upload-a-geojson-map
icon: upload
permalink: "/pt/custom-maps/how-to-upload-a-geojson-map/"
video: vE_KkxSHG7I
start: 265.8
end: 534.2
moments:
- at: 265
  label: Agrupe salários por código postal
- at: 298
  label: Abra a formatação do mapa
- at: 326
  label: 'Sem sinal de mais: confira as permissões'
- at: 353
  label: O id precisa bater com seus dados
- at: 404
  label: Dê zoom na área que você precisa
- at: 459
  label: Os passos de novo
questions:
- q: Um mapa personalizado desenha as formas, mas nenhum valor aparece nelas. O que você confere?
  a: Confira se cada feature do GeoJSON tem um id ao lado de "type", não só dentro de "properties", e se o id tem o mesmo valor do campo pelo qual você agrupa.
- q: Um usuário não vê o botão que adiciona um mapa personalizado. Por quê?
  a: Falta a permissão de mapas personalizados no conjunto de permissões dele. Compare com o conjunto de permissões de um usuário que vê o botão.
snippets:
- title: 'Uma forma que o CRM Analytics reconhece: id no nível superior'
  lang: json
  code: |
    {
      "type": "FeatureCollection",
      "features": [
        {
          "type": "Feature",
          "id": "90012",
          "properties": { "name": "90012" },
          "geometry": {
            "type": "Polygon",
            "coordinates": [[
              [-118.25, 34.05],
              [-118.23, 34.05],
              [-118.23, 34.07],
              [-118.25, 34.07],
              [-118.25, 34.05]
            ]]
          }
        }
      ]
    }
---
Você pode fazer isso em uma lente ou direto em um dashboard. Os passos são os mesmos.

1. Explore o dataset. Pegue a soma dos salários e agrupe por código postal.
2. Mude o tipo de gráfico para mapa.
3. Abra o painel de formatação e vá à seção **Map**.
4. Aperte o sinal de mais ao lado do tipo de mapa e escolha o arquivo GeoJSON.
5. Dê ao mapa um nome e um rótulo.
6. Dê zoom na parte que quer mostrar e aperte **Done**.
7. Salve a lente ou leve para um dashboard.

Se não houver sinal de mais, seu conjunto de permissões não inclui mapas personalizados.

A falha mais comum é um mapa vazio: as formas aparecem sem cor nenhuma. O CRM Analytics compara o valor do grupo com o `id` de cada forma. Esse `id` precisa estar no nível superior da feature. Muitos arquivos da web deixam ele dentro de `properties`, e aí nada combina, então suba o campo antes de enviar.
