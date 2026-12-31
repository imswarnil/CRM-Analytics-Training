---
title: Dados ao vivo do Snowflake e conexões de saída
nav: Ao vivo e saída
description: Consulte uma tabela do Snowflake ao vivo de um dashboard, sem copiar, e envie dados preparados para S3 ou Snowflake com uma conexão de saída.
lang: pt
section: data-sync
number: 4
slug: how-to-use-live-snowflake-data
icon: snowflake
permalink: "/pt/data-sync/how-to-use-live-snowflake-data/"
video: Dll-NX8n5ys
start: 388.6
end: 548.2
moments:
- at: 388
  label: Conecte pelo MuleSoft
- at: 402
  label: Copie a tabela ou consulte ao vivo
- at: 441
  label: Crie um dataset ao vivo
- at: 465
  label: Envie dados para S3 ou Snowflake
- at: 516
  label: Ache em live datasets
questions:
- q: Qual é a diferença entre uma tabela do Snowflake sincronizada e uma ao vivo?
  a: A sincronizada é copiada para o CRM Analytics em um agendamento. A ao vivo fica no Snowflake, e cada consulta do dashboard roda lá, então os dados são atuais, mas a velocidade depende do Snowflake.
- q: Como você envia dados do CRM Analytics para outro sistema?
  a: Crie uma conexão de saída, por exemplo para S3 ou Snowflake, e grave nela a partir de uma receita com um nó de saída.
---
Nem todos os dados precisam ser copiados. Há três formas de trabalhar com fontes externas.

**Conexão de entrada.** A tabela é copiada pela sincronização de dados em um agendamento. Depois, as receitas podem juntá-la com dados do Salesforce.

**Conexão ao vivo.** A tabela fica no Snowflake. Você a escolhe, seleciona um app para guardar, e ela aparece no Analytics Studio como um dataset ao vivo. Você explora como qualquer dataset, mas cada clique envia uma consulta ao Snowflake e traz a resposta.

**Conexão de saída.** Os dados vão no outro sentido. Uma receita grava o resultado no S3 ou no Snowflake, onde outras equipes podem usar.

Escolha ao vivo quando a tabela for muito grande ou precisar estar atualizada. Escolha a cópia quando precisar juntar com registros do Salesforce ou quando a velocidade para muitos usuários importar. Com dados ao vivo, cada clique de cada pessoa é trabalho para o data warehouse, e alguém paga por isso.

O nome atual da Salesforce para a opção ao vivo é direct data.
