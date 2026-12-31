---
title: 'Tipos de consulta: aggregateflex, saql, soql'
description: O tipo de consulta decide como escrever um binding. Aprenda a reconhecer steps aggregateflex, grain, saql, staticflex e soql no JSON do dashboard.
lang: pt
section: bindings
number: 2
slug: query-types-explained
nav: Tipos de consulta
icon: layers
permalink: "/pt/bindings/query-types-explained/"
video: vVw8j_tw7KQ
start: 365.5
end: 768.8
moments:
- at: 365
  label: Aggregate flex, a forma compacta
- at: 444
  label: Grain, a antiga values table
- at: 469
  label: Consultas SAQL
- at: 519
  label: Consultas custom com valores seus
- at: 574
  label: Consultas diretas e Apex
- at: 674
  label: 'Exemplo: leia o usuário logado'
questions:
- q: O que é uma consulta em forma compacta?
  a: É uma consulta guardada como propriedades JSON separadas, como measures, groups e filters. Você a obtém ao montar um gráfico clicando, e o tipo habitual é aggregateflex.
- q: Quando você usaria um step Apex?
  a: Quando nem um dataset nem o SOQL conseguem dar os dados, por exemplo para chamar outra API ou rodar lógica complexa. Ele pede uma classe Apex REST e um desenvolvedor para cuidar.
- q: Um step soql participa do faceting?
  a: Não. Os resultados ainda podem filtrar outras consultas, mas você mesmo precisa escrever esse binding.
snippets:
- title: A mesma pergunta em forma compacta
  lang: json
  code: |
    "Amount_by_Stage_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["sum", "Amount"]],
        "groups": ["StageName"]
      }
    }
- title: E em SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = limit q 2000;
---
Antes de fazer binding em uma consulta, olhe o tipo dela no JSON. O tipo diz que formato o valor precisa ter.

- **aggregateflex** é o que você obtém clicando. Medidas, grupos e filtros são propriedades separadas. As pessoas chamam de forma compacta.
- **grain** é o tipo antigo para tabelas de linhas individuais. Você ainda o encontra em dashboards antigos.
- **saql** guarda a consulta inteira como uma linha de texto.
- **staticflex** é uma consulta custom. Você digita os valores, muitas vezes para um toggle. Antes se chamava static step.
- **soql** lê objetos do Salesforce diretamente, com o acesso de quem está olhando.
- **apex** chama sua própria classe Apex.

O último exemplo pede ao objeto User um registro, a pessoa logada. Um binding pode então mostrar esse nome.

Se você copiar um binding de uma consulta compacta para uma consulta SAQL, muitas vezes ele falha, porque uma espera listas e a outra espera texto.
