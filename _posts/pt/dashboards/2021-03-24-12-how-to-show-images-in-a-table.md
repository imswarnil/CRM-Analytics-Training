---
title: Mostre imagens em um widget de tabela
nav: Tabela com fotos
description: Adicione uma values table, inclua um campo com URL de imagem e mostre como figura. Serve para fotos de donos ou produtos, com dicas de colunas.
lang: pt
section: dashboards
number: 12
slug: how-to-show-images-in-a-table
icon: image
permalink: "/pt/dashboards/how-to-show-images-in-a-table/"
video: 947dd51bXE4
start: 374.3
end: 564.1
moments:
- at: 374
  label: Adicione uma values table
- at: 413
  label: Colunas padrão e mais uma
- at: 454
  label: Ajuste a tabela ao widget
- at: 479
  label: Mostre o dado como imagem
- at: 518
  label: Renomeie a coluna da foto
- at: 531
  label: Edite campos do dataset na lente
questions:
- q: Como mostrar fotos de produtos em uma tabela de dashboard?
  a: Traga para o dataset um campo com a URL da imagem, adicione a uma values table e defina essa coluna para mostrar o dado como imagem.
- q: Você quer mudar um rótulo de campo para o dataset todo, mas o dashboard só deixa copiar o nome de API. Por quê?
  a: O editor de consultas de um dashboard não edita campos do dataset. Abra o dataset em uma lente e use o painel Fields lá, com permissão para editar o dataset.
---
Uma values table lista registros individuais, para as pessoas conferirem o que há por trás de um gráfico.

1. Crie uma consulta chamada "Details" e mude para uma values table. Ela começa com as colunas padrão definidas para o dataset.
2. Adicione o campo com a foto do proprietário. Ele guarda um endereço web, não uma imagem.
3. Aperte Done, arraste um widget de tabela para a tela e solte a consulta nele.
4. Nas propriedades, ajuste o espaçamento para os dados caberem no widget e escolha o tema escuro.
5. Abra as configurações de colunas, selecione o campo da foto e escolha mostrar o dado como imagem.
6. Renomeie a coluna de algo como `OwnerId.SmallPhotoUrl` para "Photo".

Isso também funciona para fotos de produtos.

O editor de consultas parece uma lente, mas não é. Em uma lente, o painel Fields permite mudar rótulos e formatos do dataset. No dashboard, o mesmo lugar só deixa copiar o nome de API.
