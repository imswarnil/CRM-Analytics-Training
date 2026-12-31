---
title: O que acontece quando faltam campos em uma previsão
nav: Valores ausentes
description: Você ainda recebe uma pontuação quando falta um valor, mas menos confiável. Veja como usar campos de um registro pai e por que mapear todos.
lang: pt
section: deploy-predictions
number: 13
slug: what-happens-when-fields-are-missing
icon: unlink
permalink: "/pt/deploy-predictions/what-happens-when-fields-are-missing/"
video: rrJG90wzjqw
start: 27.5
end: 135.0
moments:
- at: 27
  label: As próximas duas formas de usar
- at: 39
  label: Vários modelos, uma previsão
- at: 55
  label: Use campos de um registro pai
- at: 69
  label: Uma pontuação sem todos os valores
- at: 113
  label: Onde ficam as setas
questions:
- q: Como ver que uma previsão foi feita sem alguns campos?
  a: Na resposta da API, os avisos de importação listam as colunas que faltam. Na previsão no Model Manager, alertas também apontam colunas não preenchidas.
- q: Um modelo de oportunidades precisa do setor da conta. Você copia o campo para a oportunidade?
  a: Não. No mapeamento de campos, você pode ir da oportunidade para a conta pai e escolher o setor ali.
---
Você usou a previsão em uma página de registro. Depois vêm os datasets e a API. Antes disso, uma regra vale para os três: a previsão só é tão boa quanto os valores que recebe.

Imagine que você pergunta a um colega quanto vai vender. Você diz a cidade e o produto, mas não o mês nem o desconto. Ele ainda vai dar um número. Só que mais fraco. O Einstein Discovery se comporta do mesmo jeito. Ele não para com um erro, então talvez ninguém note.

Para evitar isso:

- Mapeie cada coluna do modelo a um campo.
- Use campos de registros relacionados. Na tela de mapeamento, uma pequena seta ao lado de um campo abre o objeto pai. De uma oportunidade você chega à conta e aos campos dela.
- Pegue de um dataset extra os valores que não estão no Salesforce.

Se você tiver vários modelos em uma previsão, confira isso em cada um. Eles podem usar colunas diferentes.
