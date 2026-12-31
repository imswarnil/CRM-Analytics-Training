---
title: 'Do dataset à previsão: as peças e a ordem delas'
nav: De dataset a previsão
description: 'Datasets, receitas, histórias, modelos e previsões: veja o que cada peça faz, como se conectam e onde usar a previsão pronta.'
lang: pt
section: einstein-discovery
number: 13
slug: from-dataset-to-prediction
icon: workflow
permalink: "/pt/einstein-discovery/from-dataset-to-prediction/"
video: 8j8znCSR_SU
start: 1576.6
end: 1789.7
moments:
- at: 1576
  label: As peças que você já conhece
- at: 1621
  label: Explore os dados primeiro
- at: 1639
  label: Uma história tem um modelo por trás
- at: 1658
  label: Várias histórias em um dataset
- at: 1679
  label: Implante em uma previsão
- at: 1743
  label: Pontue um dataset inteiro
questions:
- q: Uma previsão pode usar mais de um modelo?
  a: Sim. Você implanta vários modelos na mesma previsão e dá a cada um um filtro, por exemplo um modelo por região. Cada registro é pontuado pelo modelo que combina com ele.
- q: O que um sistema externo envia e recebe quando chama a API de previsão?
  a: Envia o ID da previsão e os valores de entrada do registro. Recebe a pontuação e, se pedir, os principais motivos e as melhorias sugeridas.
links:
- title: 'Trailhead: implante um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
O Einstein Discovery usa as mesmas peças do resto do CRM Analytics e acrescenta algumas próprias.

1. **Dataset.** Tudo começa aqui. Uma história não consegue ler objetos do Salesforce diretamente.
2. **Receita.** Junta dados e adiciona campos como durações e flags.
3. **Lente.** Olhe os dados antes de seguir. Como os valores se distribuem?
4. **História.** Os gráficos e explicações que você lê. Por trás há um modelo com números de qualidade.
5. **Previsão.** A forma implantada que outras ferramentas podem chamar.

Um dataset pode ter muitas histórias. Filtre uma para estágios iniciais e outra para finais, ou faça uma para cada região. Você pode juntá-las em uma previsão, para os usuários verem uma pontuação só.

A previsão pronta pode aparecer em uma página Lightning, responder a chamadas de API, adicionar uma coluna prevista a um dataset em uma receita ou funcionar dentro do Tableau.

Não confunda a história com a previsão. Se você melhorar a história, os usuários não veem mudança até você implantar o modelo novo.
