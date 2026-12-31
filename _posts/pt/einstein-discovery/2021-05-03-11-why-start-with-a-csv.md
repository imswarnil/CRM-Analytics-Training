---
title: 'Comece com um CSV: duas fases do projeto'
nav: Comece pequeno
description: Carregue um CSV rápido primeiro, ache os 25 a 30 campos que importam e só depois monte o fluxo de dados real. Não espere dados perfeitos.
lang: pt
section: einstein-discovery
number: 11
slug: why-start-with-a-csv
icon: footprints
permalink: "/pt/einstein-discovery/why-start-with-a-csv/"
video: 8j8znCSR_SU
start: 1108.6
end: 1438.1
moments:
- at: 1108
  label: 'Fase 1: um CSV rápido'
- at: 1143
  label: Não comece pelos pipelines de dados
- at: 1233
  label: Bom o bastante, e no ar
- at: 1259
  label: E os dados bagunçados?
- at: 1314
  label: Atualização, durações e flags
- at: 1406
  label: Como as pessoas vão usar?
questions:
- q: Por que começar um projeto de Einstein Discovery com um arquivo CSV?
  a: Você aprende em horas quais campos importam. Se montar o pipeline completo antes, gasta semanas em campos que o modelo talvez nunca use.
- q: Com que frequência atualizar um modelo implantado?
  a: Não todo dia. Atualize quando a precisão cair, quando o negócio mudar ou em um plano, como a cada poucos meses. As pontuações ainda podem ser atualizadas todo dia.
- q: Por que uma duração costuma ser uma entrada melhor que uma data?
  a: Uma data como 3 de maio de 2019 não volta. "24 meses com o mesmo celular" pode ser comparado entre clientes e ainda faz sentido no ano que vem.
---
Muitos projetos travam antes do primeiro modelo, porque a equipe tenta conectar todos os sistemas primeiro. Trabalhe em duas fases.

**Fase 1.** Exporte alguns arquivos CSV e carregue. Rode uma história, leia os alertas, mude algo e rode de novo. Você pode começar com 200 campos, mas no final um modelo normalmente usa de 25 a 30.

**Fase 2.** Agora você sabe quais campos importam. Monte o fluxo de dados real só para eles, com joins, durações como "meses desde o último pedido" e flags baseadas em uma condição.

Os dados não precisam ser perfeitos. Se os erros se espalham por igual em todos os grupos, causam menos dano. Se uma região tem dados muito piores que as outras, corrija isso primeiro, porque o modelo aprende os erros como se fossem fatos.

Um modelo que ajuda os usuários hoje muitas vezes vale mais que mais um mês de trabalho por 2% a mais de precisão.

Decida cedo também onde as pessoas vão ver o resultado: em uma página de registro, em um dashboard com os dez primeiros ou em outro sistema.
