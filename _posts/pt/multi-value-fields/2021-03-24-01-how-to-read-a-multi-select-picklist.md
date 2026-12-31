---
title: Leia uma lista de seleção múltipla em um dataset
nav: Seleção múltipla
description: Marque uma multi-select picklist como multivalor e defina o separador, para o CRM Analytics contar cada escolha e não o texto todo como um valor.
lang: pt
section: multi-value-fields
number: 1
slug: how-to-read-a-multi-select-picklist
icon: list-checks
permalink: "/pt/multi-value-fields/how-to-read-a-multi-select-picklist/"
video: pjW57Q8pi70
start: 3.5
end: 101.6
moments:
- at: 3
  label: De onde vêm esses campos
- at: 43
  label: Edite o campo no dataflow
- at: 77
  label: Defina o separador
questions:
- q: Um gráfico por uma lista de seleção múltipla mostra barras como "Email;Phone". Como você corrige?
  a: Diga ao CRM Analytics que o campo é multivalor e informe o separador, um ponto e vírgula nas listas do Salesforce. Assim cada escolha vira um valor próprio.
- q: Por que um gráfico agrupado por um campo multivalor pode somar mais que o total?
  a: Um registro com duas escolhas é contado uma vez em cada uma. As barras estão certas uma a uma, mas você não pode somá-las.
snippets:
- title: Um campo multivalor no nó digest de um dataflow
  lang: json
  code: |
    "Load_Accounts": {
      "action": "sfdcDigest",
      "parameters": {
        "object": "Account",
        "fields": [
          { "name": "Id" },
          { "name": "Name" },
          {
            "name": "Interests__c",
            "isMultiValue": true,
            "multiValueSeparator": ";"
          }
        ]
      }
    }
links:
- title: 'Salesforce Developers: campos multivalor em SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-multivalue.html
---
Alguns campos guardam mais de um valor em um registro: uma lista de seleção múltipla (multi-select picklist), uma lista de membros da equipe ou uma coluna de CSV com nomes separados por vírgulas.

Sem ajuda, o CRM Analytics lê esse campo como um texto longo. "Customer;Partner" vira um valor próprio, ao lado de "Customer" e "Partner", e um filtro em Customer não encontra esse registro.

A correção é feita onde o objeto é lido, no dataflow:

1. Abra o nó digest do objeto.
2. Vá aos campos selecionados e edite o que você quer.
3. Marque como multivalor.
4. Informe o separador. Nas multi-select picklists do Salesforce, é um ponto e vírgula.

Agora um registro com duas escolhas é encontrado nas duas. Se um registro diz "Customer" e outro diz "Customer;Client", a contagem de Customer dá dois.

O criador simples de datasets não tem essa configuração, então você precisa do editor de dataflow. Confira o separador com um registro real, porque um separador errado não dá erro e os textos longos continuam ali.
