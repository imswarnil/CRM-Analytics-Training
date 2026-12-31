---
title: "Tour pelo Data Manager"
description: "Veja onde ficam trabalhos, dataflows, receitas, datasets e dados conectados no Data Manager e como adicionar um objeto do Salesforce ou uma conexão externa."
lang: pt
section: crm-analytics-basics
number: 8
slug: data-manager
nav: "Tour do Data Manager"
icon: server-cog
permalink: /pt/crm-analytics-basics/data-manager/
video: "aPwndqsmaGk"
start: 1166
end: 1362
moments:
  - at: 1182
    label: "Trabalhos, dataflows e receitas"
  - at: 1243
    label: "Dados conectados"
  - at: 1286
    label: "Adicione uma conexão"
questions:
  - q: "Um dataset não foi atualizado hoje de manhã. Onde você olha primeiro?"
    a: "Abra o monitor de trabalhos no Data Manager. Encontre a sincronização, a receita ou o dataflow que falhou, leia o erro, corrija a causa e execute de novo."
  - q: "Como você adiciona um campo novo do Salesforce a um dataset?"
    a: "Confira se o usuário de integração consegue ler o campo. Adicione o campo ao objeto sincronizado, execute a sincronização, depois inclua o campo na receita e execute a receita."
---
O Data Manager é o local de trabalho da camada de dados. Você pode abrir pelo Analytics Studio. As áreas principais são:

- **Trabalhos**: o que rodou, o que está rodando e o que falhou.
- **Dataflows e receitas**: as instruções que criam os datasets.
- **Datasets**: todos os da org, criados por uma pessoa ou por um app.
- **Dados conectados**: os objetos e as tabelas que a sincronização trouxe.
- **Conexões**: de onde os dados vêm e para onde podem ser enviados.

Para trazer mais dados do Salesforce, abra a conexão local, escolha o objeto e depois os campos na tela seguinte. Você também pode começar em uma receita e adicionar objetos ali.

Para adicionar uma fonte externa, crie uma conexão nova e escolha um conector. A maioria acessa sistemas em nuvem. Para um banco de dados dentro da sua rede, use uma ferramenta como o MuleSoft ou outro produto de ETL que envie os dados. Dados enviados assim podem chegar direto como dataset, então não espere encontrar esses dados em dados conectados.
