---
title: 'Saída da receita: dataset, CSV ou outro sistema'
nav: Opções de saída
description: Um nó de saída grava um dataset, um arquivo CSV ou linhas para outro sistema. Veja para que serve cada um e por que o CSV não baixa sozinho.
lang: pt
section: recipes
number: 14
slug: where-a-recipe-can-send-data
icon: share
permalink: "/pt/recipes/where-a-recipe-can-send-data/"
video: ZjndHJc6UHs
start: 216.7
end: 317.4
moments:
- at: 216
  label: Três tipos de saída
- at: 233
  label: Quando enviar dados para fora
- at: 257
  label: O que acontece com uma saída CSV
- at: 289
  label: O usuário que pode baixar
questions:
- q: Como alguém pega o arquivo depois que uma receita grava em CSV?
  a: Os arquivos ficam guardados no Salesforce. O usuário indicado no nó de saída os baixa pela API pública, por exemplo com uma ferramenta de desenvolvedor.
- q: Uma receita pode gravar mais de um resultado?
  a: Sim. Faça ramos na receita e dê a cada um o próprio nó de saída. Isso carrega a origem uma vez, o que é mais barato que duas receitas lendo os mesmos dados.
---
O nó Output decide para onde vai o resultado.

- **Dataset.** A escolha normal, para dashboards e lentes.
- **Output connection** (conexão de saída). Envia as linhas para outro sistema. O vídeo cita Snowflake e Amazon S3. Hoje há mais, como Azure Data Lake e o próprio Salesforce.
- **CSV.** Grava as linhas em um ou mais arquivos.

A opção CSV surpreende, porque nenhum arquivo cai no seu computador. O Salesforce guarda o resultado, e você o pega pela API. No nó, você escolhe:

1. O usuário que pode baixar os arquivos.
2. Se o arquivo tem linha de cabeçalho.
3. Como dividir um resultado grande em vários arquivos.

Se for dividido, você baixa cada parte e junta sozinho.

Então a saída CSV serve para um desenvolvedor ou um script agendado. Para um arquivo pequeno de vez em quando, exportar de uma lente é mais fácil. Se os dados vão para o mesmo sistema toda noite, use uma conexão de saída e deixe arquivos de fora.
