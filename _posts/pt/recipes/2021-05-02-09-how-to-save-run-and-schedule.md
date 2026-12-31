---
title: Salve, execute e agende uma receita
nav: Executar e agendar
description: Uma receita não cria nada até ter um nó de saída e rodar. Adicione a saída, use Save and Run, acompanhe no Monitor e defina um agendamento.
lang: pt
section: recipes
number: 9
slug: how-to-save-run-and-schedule
icon: calendar-check
permalink: "/pt/recipes/how-to-save-run-and-schedule/"
video: RwAjt3m4uBU
start: 1591.9
end: 1690.3
moments:
- at: 1591
  label: Adicione o nó de saída
- at: 1625
  label: Save and Run
- at: 1637
  label: Acompanhe o trabalho no Monitor
- at: 1664
  label: Agende pelo menu da receita
questions:
- q: Qual é a diferença entre Save e Save and Run?
  a: Save só guarda os passos. Save and Run também inicia o trabalho, e é esse trabalho que cria ou substitui o dataset.
- q: Uma receita foi mudada ontem, mas o dashboard está igual. O que você confere?
  a: Veja no Monitor se a receita rodou depois da mudança e se deu certo. Uma receita salva que não rodou deixa o dataset antigo no lugar.
links:
- title: 'Trailhead: prepare seus dados'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Até aqui, todos os passos são só um plano. A prévia mostra uma amostra, e ainda não existe dataset.

1. Clique no sinal de mais depois do último nó e escolha **Output**.
2. Mantenha o tipo **Dataset** e dê um nome claro. Clique em Apply.
3. Clique em **Save and Run** e dê um nome à receita. **Save** sozinho guarda seu trabalho, mas não inicia nada.
4. No Data Manager, abra o **Monitor** para ver se o trabalho está rodando, terminou ou falhou.
5. Vá à lista de receitas, abra o menu ao lado da sua e defina um agendamento.

Pense no que precisa rodar antes. Se a receita lê objetos sincronizados, comece depois que a sincronização terminar. Se lê um dataset, comece depois do trabalho que cria esse dataset.

Ligue também as notificações, para saber de uma falha antes dos usuários. O dataset mantém os dados da última execução boa, e um número antigo é igualzinho a um novo.
