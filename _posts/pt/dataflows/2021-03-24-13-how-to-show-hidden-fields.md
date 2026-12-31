---
title: Mostre campos ocultos com um schema no dataflow
description: Roles e RolePath de um nó flatten ficam ocultos por padrão. Adicione uma seção schema ao JSON do dataflow para mostrá-los e faça backup antes.
lang: pt
section: dataflows
number: 13
slug: how-to-show-hidden-fields
nav: Schema e backup do JSON
icon: braces
permalink: "/pt/dataflows/how-to-show-hidden-fields/"
video: RMf50gmKnng
start: 1214.9
end: 1348.8
moments:
- at: 1214
  label: Flatten no app de vendas
- at: 1238
  label: Por que Roles e RolePath ficam ocultos
- at: 1276
  label: O que uma seção schema faz
- at: 1303
  label: Veja a prévia do JSON
- at: 1325
  label: Baixe um backup primeiro
questions:
- q: Você achatou a hierarquia de funções, mas não acha o campo Roles em uma lente. Por quê?
  a: O flatten cria os dois campos de saída como campos de sistema, que a interface esconde. Defina isSystemField como false para eles em uma seção schema e rode o dataflow de novo.
- q: O que você faz antes de mudar um dataflow em produção?
  a: Baixe o arquivo JSON dele. Se a mudança quebrar algo, envie esse arquivo e você volta à versão que funcionava.
snippets:
- title: Tornar visíveis os campos do flatten
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "schema": {
          "objects": [
            {
              "label": "UserRoles",
              "fields": [
                { "name": "Roles", "label": "Roles", "isSystemField": false },
                { "name": "RolePath", "label": "Role Path", "isSystemField": false }
              ]
            }
          ]
        },
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath"
        }
      }
    }
---
O app do modelo de vendas tem um nó flatten funcionando, então abra o dataflow dele e procure "Flatten".

Depois de uma execução, você pode achar que falhou, porque Roles e RolePath não aparecem em uma lente. Eles estão lá. O flatten os marca como campos de sistema, e a interface esconde esses campos. As regras de segurança ainda podem usá-los.

Para mostrá-los, adicione uma seção `schema` ao nó. Um schema muda como um campo é descrito, como o rótulo ou se ele é oculto. Não muda os dados. É a mesma ideia do arquivo de metadados que você pode enviar com um CSV.

Você encontra essa parte no JSON, não na janela normal do nó. Os botões no topo permitem ver a prévia do JSON, baixar e enviar.

Baixe antes de cada mudança, mesmo pequena. Leva alguns segundos e é o jeito mais rápido de voltar quando um dataflow de produção para de funcionar.
