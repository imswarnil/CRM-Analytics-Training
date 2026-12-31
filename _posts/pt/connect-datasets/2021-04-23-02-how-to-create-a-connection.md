---
title: Como conectar datasets com Connect Data Sources
description: Ligue dois datasets por um campo em comum, como industry, para que o clique em um gráfico filtre também o outro. Cada campo precisa de uma conexão.
lang: pt
section: connect-datasets
number: 2
slug: how-to-create-a-connection
nav: Criar uma conexão
icon: cable
permalink: "/pt/connect-datasets/how-to-create-a-connection/"
video: ohWr_sTvH3c
start: 230.7
end: 364.9
moments:
- at: 230
  label: Abra o Connect Data Sources
- at: 249
  label: Ligue industry com industry
- at: 279
  label: Teste a conexão
- at: 300
  label: Cada campo precisa da própria conexão
- at: 338
  label: Por que os campos em comum importam
questions:
- q: Como fazer um clique filtrar gráficos de outro dataset sem código?
  a: No modo de edição, abra o Connect Data Sources e crie uma conexão entre os campos correspondentes dos dois datasets. Assim, as seleções nesse campo filtram os dois.
- q: Você conectou dois datasets por industry, mas um clique em um nome de oportunidade não faz nada. Por quê?
  a: Uma conexão cobre só o campo que você escolheu. Crie uma segunda que ligue o nome da oportunidade nos dois datasets.
- q: A conexão existe, mas o segundo gráfico fica vazio depois de um clique. O que pode estar errado?
  a: Os valores não são exatamente iguais, por exemplo com grafia ou rótulos diferentes, ou não há dados correspondentes. Compare os valores do campo nos dois datasets.
---
O **Connect Data Sources** diz ao dashboard que um campo de um dataset significa o mesmo que um campo de outro.

1. No modo de edição, abra o menu do dashboard e escolha **Connect Data Sources** (conectar fontes de dados).
2. Crie uma conexão nova e dê o nome do campo, por exemplo Industry.
3. Escolha o primeiro dataset e o campo industry dele.
4. Escolha o segundo dataset e o campo industry dele. A ordem não importa, e você pode adicionar mais datasets.
5. Salve, feche e teste no modo de visualização.

Clique em Energy e agora o gráfico de produtos também muda.

Depois clique em um nome de oportunidade, e o gráfico de produtos fica parado. Cada campo precisa da própria conexão. Volte e crie uma para o nome da oportunidade, e faça o mesmo para todos os outros campos em que os usuários clicam.

Isso funciona porque o dataset de produtos já tem os campos de conta e de oportunidade. Se um campo falta em um dos lados, não há o que conectar, e você precisa primeiro adicioná-lo na receita.
