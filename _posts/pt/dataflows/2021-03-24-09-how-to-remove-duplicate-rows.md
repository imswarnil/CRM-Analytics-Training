---
title: Como remover linhas duplicadas em um dataflow
description: Mantenha só a linha mais recente de cada registro. Ordene por data decrescente, marque a mais nova com computeRelative e use um nó filter no resto.
lang: pt
section: dataflows
number: 9
slug: how-to-remove-duplicate-rows
nav: Remover duplicadas
icon: copy-x
permalink: "/pt/dataflows/how-to-remove-duplicate-rows/"
video: RMf50gmKnng
start: 11.1
end: 426.4
moments:
- at: 11
  label: 'O objetivo: uma linha por oportunidade'
- at: 58
  label: Adicione um segundo nó computeRelative
- at: 86
  label: Ordem decrescente, a mais nova primeiro
- at: 177
  label: Veja como a flag funciona
- at: 254
  label: Filtre pela flag
- at: 344
  label: Confira os dois datasets
questions:
- q: Como manter só o registro mais recente por cliente em um dataflow?
  a: Particione pelo cliente e ordene por data decrescente em um nó computeRelative. Marque a linha que não tem anterior e depois mantenha só as marcadas com um nó filter.
- q: Como escrever um nó filter que mantém linhas em que Status é Open?
  a: Status:EQ:Open, sem aspas. A comparação diferencia maiúsculas e minúsculas. Você também pode ligar Use SAQL e escrever uma condição SAQL.
snippets:
- title: 'Nó filter: manter a linha mais nova'
  lang: json
  code: |
    {
      "Keep_Latest": {
        "action": "filter",
        "parameters": {
          "source": "Add_DupFlag",
          "filter": "DupFlag:EQ:N/A"
        }
      }
    }
links:
- title: 'Salesforce Ben: visão geral das transformações de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Você tem várias linhas para cada oportunidade e quer só a mais nova. Não existe função "última", então ordene ao contrário.

1. Adicione um nó computeRelative a partir do mesmo dataset carregado.
2. Particione por oportunidade e ordene pela data do snapshot, **descending** (decrescente). Agora a linha mais nova é a primeira do grupo.
3. Adicione um campo chamado DupFlag. Ele pega o nome da oportunidade da linha anterior, com "N/A" como padrão.
4. A linha mais nova não tem nada antes, então recebe "N/A". Toda linha mais antiga recebe um nome.
5. Adicione um nó filter com `DupFlag:EQ:N/A`.
6. Registre o resultado como um dataset novo.

Um dataset carregado pode alimentar dois ramos. Você não precisa carregá-lo de novo.

O filtro tem a própria sintaxe curta, sem aspas. Maiúsculas e minúsculas importam. Se o resultado vier vazio, confira isso primeiro.

Depois da execução, abra os dois datasets como tabela. O primeiro tem todos os meses. O segundo deve ter uma linha por oportunidade.
