---
title: No que o Einstein Discovery é bom e no que não é
nav: Quando usar ou não
description: Use o Einstein Discovery para aumentar ou diminuir um resultado. Não use para séries temporais, texto livre, anomalias ou next best action.
lang: pt
section: einstein-discovery
number: 12
slug: what-it-is-good-at
icon: thumbs-up
permalink: "/pt/einstein-discovery/what-it-is-good-at/"
video: 8j8znCSR_SU
start: 1442.0
end: 1573.4
moments:
- at: 1442
  label: Insights apoiados em estatística
- at: 1456
  label: Compartilhe o que os especialistas sabem
- at: 1482
  label: Um bom encaixe
- at: 1495
  label: Um mau encaixe
- at: 1537
  label: Sem texto e sem séries temporais
questions:
- q: Dá para usar o Einstein Discovery para projetar a receita do próximo trimestre como série temporal?
  a: Não. Ele prevê o resultado de um único registro a partir dos campos dele. Para uma tendência no tempo, use previsão de séries temporais em uma receita ou em uma consulta de dashboard.
- q: Por que o Einstein Discovery é fraco para achar anomalias?
  a: Ele aprende padrões que muitas linhas compartilham. Uma anomalia é rara por definição, então há pouco para o modelo aprender.
links:
- title: 'Trailhead: explore os recursos do Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-quick-look/meet-einstein-discovery
---
Alinhe as expectativas antes de o projeto começar. O Einstein Discovery não vai surpreender você todo dia. Muito do que ele acha já é sabido pelas poucas pessoas que melhor entendem o negócio. O ganho é que o achado agora foi testado com números e que todos os demais podem usá-lo também.

**Um bom encaixe:** você quer aumentar ou diminuir um resultado e tem registros passados com resultado conhecido. Você recebe padrões, motivos e sugestões.

**Um mau encaixe:**

- escolher a próxima melhor oferta ou ação para um cliente
- descobrir quais produtos são comprados juntos
- achar registros raros e estranhos
- ler texto livre, como e-mails ou comentários
- projetar um valor no tempo, como o preço de uma ação daqui a 20 dias

Para o último, o CRM Analytics tem outras ferramentas. Receitas e dashboards fazem previsões de séries temporais. No vídeo, isso ainda era um piloto nas receitas.

Algumas pessoas remodelam os dados para forçar um caso que não encaixa. Veja antes se outra ferramenta faz o trabalho.
