---
title: Calcule a idade da oportunidade em uma receita
nav: Idade da oportunidade
description: Conte os dias entre duas datas com a opção Date Difference em uma receita, sem código, e corrija uma idade que sai negativa.
lang: pt
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/pt/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1117.5
end: 1241.8
moments:
- at: 1117
  label: Quanto tempo o negócio ficou aberto
- at: 1146
  label: Use Date Difference sem código
- at: 1197
  label: Corrija um resultado negativo
questions:
- q: O Date Difference dá um número negativo de dias. O que está errado?
  a: As duas datas estão invertidas. Para a idade da oportunidade, comece pela data de criação e use a data de fechamento como data final.
- q: Como calcular os dias entre duas datas sem escrever uma fórmula?
  a: Adicione uma transformação em um campo de data e escolha Date Difference. Você escolhe as duas datas, então não precisa saber a sintaxe.
links:
- title: 'Salesforce Blogger: datas em receitas, explicadas'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
A idade é o número de dias da data de criação até a data de fechamento. Ela diz quanto tempo um negócio ficou aberto.

1. Na receita, selecione a data de criação e abra o menu de fórmula.
2. Escolha **Date Difference**.
3. Escolha a data de fechamento como data final.
4. Dê um nome ao campo, por exemplo "Opportunity Age", e clique em Apply.
5. Confira a nova coluna na prévia.

**O que pode dar errado.** Se os números forem negativos, você começou pela data errada. Apague a transformação, ou edite, e comece pela data de criação.

Você não precisa saber a sintaxe de fórmulas para isso. Use uma fórmula personalizada só quando a regra tiver condições, como contar até hoje para um negócio ainda aberto.

Faça isso na receita, e todos os dashboards mostram a mesma idade.
