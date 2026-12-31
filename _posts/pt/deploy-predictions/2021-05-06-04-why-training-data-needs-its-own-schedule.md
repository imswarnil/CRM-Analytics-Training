---
title: Por que os dados de treino merecem um agendamento próprio
nav: Dados de treino à parte
description: Dados de treino mudam devagar, então não os recrie nos trabalhos diários. Faça em um dataflow separado e confira linhas, médias e equilíbrio.
lang: pt
section: deploy-predictions
number: 4
slug: why-training-data-needs-its-own-schedule
icon: calendar-clock
permalink: "/pt/deploy-predictions/why-training-data-needs-its-own-schedule/"
video: yS1hQtdjGr4
start: 580.2
end: 931.5
moments:
- at: 580
  label: Crie um app para o trabalho
- at: 607
  label: Leia o objeto Daily Sales
- at: 632
  label: Um trabalho separado, uma vez por mês
- at: 711
  label: Vários objetos em projetos reais
- at: 777
  label: Confira as linhas e a média
- at: 839
  label: Cidades boas, mail-in fraco
- at: 878
  label: Quando sim e não estão desequilibrados
questions:
- q: Por que separar o trabalho dos dados de treino dos trabalhos diários?
  a: Ele lê muito histórico que quase não muda, então rodar todo dia desperdiça tempo e capacidade. Um trabalho separado pode rodar por mês e não atrasa os dashboards.
- q: Como conferir rápido se um dataset de churn está equilibrado?
  a: Agrupe as linhas pelo campo de churn em uma lente e conte. Se 95% estão em um grupo, planeje para isso e não julgue o modelo só pela acurácia.
---
Seus dashboards precisam de dados novos todo dia. Um modelo não. Se você treina com um milhão de registros antigos, um dia a mais não muda quase nada.

Então o dataset de treino ganha um dataflow próprio, com agendamento próprio. Uma vez por mês basta neste exemplo. O dataflow é muito pequeno: ler o objeto Daily Sales, escolher os campos, registrar o dataset em um app. Um de verdade juntaria vários objetos, como oportunidades, contas e produtos. Em um projeto novo, você pode fazer o mesmo em uma receita.

Depois abra o dataset e confira:

- **Linhas:** cerca de 30.000.
- **Quantidade média:** 335.
- **Diferenças:** Boston e San Francisco vendem mais. Cupons vendem bem, mas são raros. Mail-in é comum e vende pouco.

Para um resultado de sim ou não, conte também as duas respostas. Com 95.000 clientes que ficaram e 5.000 que saíram, os dados estão desequilibrados. O modelo vê poucos exemplos do grupo que mais interessa. Uma lente mostra isso em segundos.
