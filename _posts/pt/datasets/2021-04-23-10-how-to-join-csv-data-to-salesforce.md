---
title: Junte dados de CSV a dados do Salesforce em uma receita
nav: Somar dados de CSV
description: Combine um CSV enviado com seu dataset de oportunidades em uma receita nova, mantenha uma linha por oportunidade e grave em um dataset novo.
lang: pt
section: datasets
number: 10
slug: how-to-join-csv-data-to-salesforce
icon: file-plus-2
permalink: "/pt/datasets/how-to-join-csv-data-to-salesforce/"
video: "-0mp2mUjyVI"
start: 2335.9
end: 2576.8
moments:
- at: 2335
  label: Dois datasets, um objetivo
- at: 2368
  label: Receita nova ou reaproveitar
- at: 2413
  label: Selecione os dois datasets
- at: 2501
  label: Mantenha o Salesforce à esquerda
- at: 2529
  label: Adicione a saída
questions:
- q: Como você combina um arquivo externo com dados do Salesforce?
  a: Envie ou conecte o arquivo e junte-o aos dados do Salesforce em uma receita por uma chave em comum, com os dados do Salesforce à esquerda. Um ID é uma chave mais segura que um nome.
- q: Depois de juntar um CSV, algumas linhas não têm valor externo. O que você confere?
  a: 'Procure chaves que não batem exatamente: espaços a mais, maiúsculas diferentes, nomes mudados ou IDs de 15 e 18 caracteres. Limpe a chave na receita antes do join.'
---
Você tem oportunidades do Salesforce e valores de faturas de um arquivo CSV. Uma receita curta junta os dois.

1. Crie uma receita e selecione os dois datasets como entrada.
2. Coloque o dataset de oportunidades à esquerda, para cada oportunidade ficar exatamente uma vez.
3. Junte os dados do CSV com um lookup pelo campo que os dois lados têm.
4. Aplique, adicione um nó de saída e dê um nome claro ao dataset novo.
5. Salve e execute.

O resultado tem o valor do Salesforce e o valor externo em uma linha, prontos para comparar.

Nem sempre você precisa de uma receita nova. Uma existente pode receber o CSV como mais uma entrada, e menos receitas significa menos para agendar e consertar.

Dois hábitos evitam problemas aqui. Dê aos datasets nomes que as pessoas consigam distinguir; vários com rótulos quase iguais facilitam escolher o errado. E confira a chave: nomes mudam e se repetem, então peça ao outro sistema o ID do Salesforce, se ele puder guardar um.
