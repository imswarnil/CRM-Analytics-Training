---
title: Adicione o número de casos a cada conta
nav: Casos por conta
description: Junte casos às contas com Look Up Multiple Values, registre o dataset e confira o resultado. Contas ficam à esquerda, casos à direita.
lang: pt
section: multi-value-fields
number: 4
slug: how-to-count-cases-per-account
icon: sigma
permalink: "/pt/multi-value-fields/how-to-count-cases-per-account/"
video: pjW57Q8pi70
start: 463.5
end: 716.2
moments:
- at: 463
  label: Contas à esquerda, casos à direita
- at: 505
  label: Defina as duas chaves
- at: 560
  label: Escolha Look Up Multiple Values
- at: 573
  label: Registre e execute
- at: 633
  label: Não agrupe pelo texto reunido
- at: 675
  label: Confira os números
questions:
- q: Você usou um lookup de valor único de contas para casos. O que a contagem de casos mostraria?
  a: No máximo 1 para cada conta, porque só um caso correspondente é pego. É a operação de vários valores que soma todos.
- q: Uma conta não tem casos. O que você obtém depois do lookup e o que faz a respeito?
  a: O campo fica vazio, não 0. Troque o valor vazio por 0 em um passo posterior se quiser mostrar ou calcular com ele.
snippets:
- title: O lookup de vários valores como um nó do dataflow
  lang: json
  code: |
    "Add_Cases_To_Accounts": {
      "action": "augment",
      "parameters": {
        "operation": "LookupMultiValue",
        "left": "Load_Accounts",
        "left_key": ["Id"],
        "relationship": "Cases",
        "right": "Add_Case_Count",
        "right_key": ["AccountId"],
        "right_select": ["CaseCount"]
      }
    }
---
Agora os casos sobem para as contas deles.

1. Adicione um nó **augment**.
2. **Left** (esquerda) é o nó das contas, com `Id` como chave.
3. **Right** (direita) é o nó que adicionou o campo de contagem, com `AccountId` como chave.
4. Dê à relação o nome `Cases`.
5. Pegue só o campo de contagem do lado direito.
6. Defina a operação como **Look Up Multiple Values**.
7. Adicione um nó **register**, dê um nome ao dataset, depois atualize e execute o dataflow.

Para conferir, explore o dataset novo, agrupe pelo nome da conta e mostre a soma da contagem de casos. Compare duas ou três contas com o Salesforce.

O passo 6 é o que faz funcionar. Com a operação padrão, Look Up Single Value, o trabalho termina sem erro e cada conta mostra no máximo um caso.

Em uma receita, você faz isso com um nó Join do tipo Lookup e a opção de vários valores. A regra de esquerda e direita continua: o objeto do qual você quer uma linha vem primeiro.
