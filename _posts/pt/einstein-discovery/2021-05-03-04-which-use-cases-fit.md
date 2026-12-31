---
title: 'Número ou sim/não: casos de uso do Einstein Discovery'
nav: Número ou sim/não
description: O Einstein Discovery prevê um número ou um de dois resultados. Veja exemplos por setor e aprenda a transformar um problema de negócio em métrica.
lang: pt
section: einstein-discovery
number: 4
slug: which-use-cases-fit
icon: binary
permalink: "/pt/einstein-discovery/which-use-cases-fit/"
video: R1xLX3gdl0Q
start: 879.3
end: 1149.9
moments:
- at: 879
  label: Dois tipos principais de resultado
- at: 921
  label: A ferramenta detecta o tipo
- at: 975
  label: Como é cada tipo
- at: 1023
  label: Perguntas de negócio como exemplos
- at: 1084
  label: De um problema a uma métrica
- at: 1117
  label: Casos de uso por setor
questions:
- q: Que regressão o Einstein Discovery usa por padrão para um número, e qual para sim ou não?
  a: Regressão linear para um número e regressão logística para um resultado de sim ou não. Ele decide pelo tipo da coluna de resultado.
- q: O Einstein Discovery consegue prever mais de duas categorias?
  a: Sim, hoje consegue. Um modelo multiclasse trata um resultado de texto com mais de dois valores. Em 2021 ele se limitava a números e resultados de dois valores.
- q: Um gerente diz "estamos perdendo dinheiro". Como transformar isso em um projeto de previsão?
  a: Encontre uma métrica que possa ser medida por registro e que as pessoas possam influenciar, como desconto por negócio ou dias até fechar. Depois decida se vai maximizar ou minimizar.
links:
- title: 'Trailhead: conheça o Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
Primeiro olhe para o que você quer prever. O tipo decide o método.

**Um número.** Quanta receita este negócio vai trazer? Quantos dias até fechar? Aqui o Einstein Discovery usa regressão linear.

**Um de dois resultados.** Este cliente vai sair? Este lead vai converter? Aqui ele usa regressão logística. Você não escolhe o método; a ferramenta verifica a coluna de resultado e escolhe.

Desde que este vídeo foi feito, a Salesforce adicionou um terceiro tipo: um resultado de texto com mais de dois valores possíveis.

Projetos reais não começam com uma coluna bonitinha. Começam com uma reclamação, como "somos lentos demais" ou "os clientes estão indo embora". Seu trabalho é transformar isso em uma métrica que possa subir ou descer:

1. Anote a reclamação.
2. Pergunte como o negócio mediria uma melhora.
3. Confira se esse valor existe em cada registro.

O erro comum é deixar o objetivo vago.
