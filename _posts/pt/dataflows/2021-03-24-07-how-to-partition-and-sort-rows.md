---
title: Particione e ordene linhas no computeRelative
description: computeRelative erra se as linhas não estiverem agrupadas e ordenadas. Carregue um CSV com edgemart, particione por oportunidade e ordene por data.
lang: pt
section: dataflows
number: 7
slug: how-to-partition-and-sort-rows
nav: Partição e ordem
icon: list-ordered
permalink: "/pt/dataflows/how-to-partition-and-sort-rows/"
video: fiVVRLc58Yw
start: 1309.2
end: 1514.8
moments:
- at: 1309
  label: Por que a ordem das linhas importa
- at: 1332
  label: Crie um dataflow separado
- at: 1343
  label: Carregue o dataset CSV com edgemart
- at: 1402
  label: Escolha a partição e a ordem
- at: 1443
  label: Veja o resultado em uma planilha
questions:
- q: O que partition by e order by fazem no computeRelative?
  a: Partition by junta as linhas de um mesmo item, como uma oportunidade. Order by ordena as linhas dentro do grupo, para anterior e próxima terem um sentido claro.
- q: O que previous() devolve na primeira linha de uma partição?
  a: Não há linha antes, então vem nulo ou o valor padrão que você definiu. Ele nunca pega uma linha de outra partição.
snippets:
- title: Agrupar por oportunidade, linha mais antiga primeiro
  lang: json
  code: |
    {
      "Add_Previous_Values": {
        "action": "computeRelative",
        "parameters": {
          "source": "Load_Snapshots",
          "partitionBy": ["OpportunityId"],
          "orderBy": [
            { "name": "SnapshotDate", "direction": "asc" }
          ],
          "computedFields": [
            {
              "name": "PrevStage",
              "label": "Previous Stage",
              "expression": {
                "sourceField": "Stage",
                "offset": "previous()",
                "default": "N/A"
              }
            }
          ]
        }
      }
    }
---
"Anterior" não significa nada até as linhas estarem em ordem. O arquivo enviado está ordenado por mês, então a linha acima de uma oportunidade pertence a outra oportunidade. Arrume isso antes de adicionar qualquer campo.

1. Crie um dataflow novo para este exercício.
2. Adicione um nó edgemart e escolha o dataset do CSV. Ele não foi criado neste dataflow, então precisa ser carregado.
3. Adicione um nó computeRelative com esse nó como origem.
4. Defina **Partition by** (particionar por) como a oportunidade.
5. Defina **Order by** (ordenar por) como a data do snapshot, crescente.

Pense em ordenar uma planilha. Todas as linhas da primeira oportunidade ficam juntas, a mais antiga em cima, depois todas as da segunda.

A primeira linha de cada grupo não tem nada antes. Dê ao campo um padrão como "N/A", para não ficar vazio.

Nosso arquivo usa o nome da oportunidade. Em dados reais, use o ID do registro, porque dois negócios podem ter o mesmo nome e aí seriam misturados em um grupo.
