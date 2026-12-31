---
title: Adicione toggles para este trimestre e o ano passado
nav: Toggles de período
description: Deixe o usuário alternar entre este trimestre e o mesmo do ano passado. Crie consultas de toggle, clone e evite que os botões sumam.
lang: pt
section: dashboards
number: 11
slug: how-to-add-date-toggles
icon: toggle-left
permalink: "/pt/dashboards/how-to-add-date-toggles/"
video: 947dd51bXE4
start: 105.9
end: 369.4
moments:
- at: 105
  label: Toggles para períodos de data
- at: 132
  label: Crie a consulta primeiro
- at: 186
  label: Esconda o valor que ninguém usa
- at: 213
  label: Solte em um widget de toggle
- at: 237
  label: Clone a consulta para os anos
- at: 320
  label: Impeça os botões de sumir
- at: 345
  label: Tire o espaço entre as células
questions:
- q: Um toggle perde alguns botões quando você seleciona algo. Como corrigir?
  a: A consulta por trás do toggle está sendo filtrada por outros widgets. Desligue a aplicação de filtros do faceting nessa consulta, e todos os botões ficam.
- q: Onde um valor como "mesmo trimestre do ano passado" deve ser calculado?
  a: Na receita, como um campo do dataset. Assim um toggle usa direto, e todos os dashboards compartilham a mesma definição.
snippets:
- title: As linhas por trás do toggle de trimestre
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'Custom_Quarter' in ["Current Quarter", "Last Year Same Quarter"];
    q = group q by 'Custom_Quarter';
    q = foreach q generate 'Custom_Quarter' as 'Custom_Quarter', count() as 'count';
links:
- title: 'Trailhead: adicione seletores que filtram o dashboard'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
A receita já marcou cada linha como trimestre atual, mesmo trimestre do ano passado ou outro. Agora dê aos usuários botões para isso.

1. Crie uma consulta chamada "Quarter selection" e agrupe por esse campo.
2. Filtre o mesmo campo para deixar "outros trimestres" de fora. Ninguém precisa de um botão para isso.
3. Arraste um widget de toggle para a tela e solte a consulta nele.
4. Clone a consulta para o toggle de ano. Mude o nome, o grupo e o filtro. O filtro ainda aponta para o campo de trimestre, então remova e adicione um novo.

Teste na prévia. Você vai ver um problema: escolha um trimestre e alguns botões de ano somem. Os dois toggles se filtram.

Para parar isso, abra a consulta de cada toggle e desligue a aplicação de filtros do faceting. O toggle continua filtrando os gráficos, mas nada filtra o toggle.

Uma dica de visual: se os usuários não gostam dos espaços entre os widgets, defina o espaçamento de células do layout como zero.
