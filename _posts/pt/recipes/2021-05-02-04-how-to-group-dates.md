---
title: Agrupe datas em Last Year e Last 30 Days
nav: Buckets de datas
description: Use buckets de datas relativas na receita para rotular linhas como Last Year ou Last 30 Days, e o dashboard precisa de um só toggle. Sem sobreposição.
lang: pt
section: recipes
number: 4
slug: how-to-group-dates
icon: calendar-range
permalink: "/pt/recipes/how-to-group-dates/"
video: RwAjt3m4uBU
start: 623.1
end: 935.5
moments:
- at: 623
  label: Um toggle para faixas de datas
- at: 686
  label: Faixas absolutas ou relativas
- at: 699
  label: Rotule o ano passado
- at: 749
  label: As faixas não podem se sobrepor
- at: 799
  label: De 60 a 30 dias atrás, últimos 30 dias
- at: 876
  label: Outras datas e nulos
questions:
- q: Qual é a diferença entre um bucket de data absoluto e um relativo?
  a: Um absoluto tem datas fixas de início e fim. Um relativo é contado a partir do dia em que a receita roda, então avança sozinho.
- q: Um campo criado com buckets relativos estava certo semana passada e está errado hoje. Por quê?
  a: Os rótulos são gravados quando a receita roda. Se a receita parou de rodar, "Last 30 days" continua significando os 30 dias antes da última execução.
links:
- title: 'Salesforce Blogger: desvendando datas em receitas'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
Os usuários gostam de um toggle para faixas de datas. Rotule cada linha na receita, e o toggle só precisa listar os valores de um campo.

Selecione a data de fechamento, clique em **Bucket** e escolha **Relative**. Defina um início e um fim para cada faixa:

| Rótulo | Unidade | De | Até |
| --- | --- | --- | --- |
| Last year | Ano | -1 | -1 |
| 60 to 30 days ago | Dia | -60 | -30 |
| Last 30 days | Dia | -29 | hoje |

Você pode misturar anos, trimestres e dias em um campo. As faixas não podem se sobrepor, porque uma linha só tem um rótulo. "Current year" e "Current quarter" não cabem no mesmo campo. Faça dois campos para isso. No começo de janeiro, "Last 30 days" também alcança o ano passado, então teste isso também.

Dê um rótulo às datas restantes e aos nulos também. Agende a receita todo dia, ou os rótulos envelhecem.
