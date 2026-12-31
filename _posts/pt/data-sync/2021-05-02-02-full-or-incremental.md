---
title: 'Sincronização completa ou incremental: qual usar?'
nav: Completa ou incremental
description: A sincronização incremental lê só o que mudou e é rápida, mas pode não ver exclusões e mudanças em fórmulas. Rode uma completa de vez em quando.
lang: pt
section: data-sync
number: 2
slug: full-or-incremental
icon: history
permalink: "/pt/data-sync/full-or-incremental/"
video: Dll-NX8n5ys
start: 122.3
end: 195.6
moments:
- at: 122
  label: Mais dataflows e conectores
- at: 136
  label: O limite de 100 objetos
- at: 157
  label: Por que você ainda precisa da completa
questions:
- q: Oportunidades apagadas ainda aparecem no dashboard, mesmo com sincronização de hora em hora. Por quê?
  a: O objeto provavelmente usa sincronização incremental, que procura registros alterados e pode não ver exclusões. Rode uma sincronização completa e depois a receita ou o dataflow.
- q: Por que um campo de fórmula pode ficar desatualizado depois de uma sincronização incremental?
  a: Quando o resultado de uma fórmula muda por causa de outro registro, a data da última modificação deste registro continua a mesma. A incremental não vê mudança e o pula.
---
A sincronização tem dois modos principais para cada objeto.

**Full** (completa) lê todos os registros de novo. É mais lenta e sempre correta.

**Incremental** lê só os registros que mudaram desde a última execução. É rápida e uma boa escolha para objetos grandes do Salesforce que sincronizam muitas vezes por dia.

O ponto fraco da incremental é o que ela não consegue ver. Ela olha a data de modificação do registro. Um registro apagado pode continuar na sua cópia, e um valor que mudou sem mexer nessa data, como uma fórmula, é pulado. O dashboard então mostra números que não batem mais com o Salesforce, e nenhum trabalho dá erro.

A solução é fácil: rode uma sincronização completa de tempos em tempos, por exemplo todo fim de semana. Há também uma opção completa periódica para objetos do Salesforce que combina as duas.

Mais dois pontos para o planejamento. Você pode sincronizar até 100 objetos, somando Salesforce e outras fontes. E a sincronização tem o próprio agendamento, separado das suas receitas e dataflows.
