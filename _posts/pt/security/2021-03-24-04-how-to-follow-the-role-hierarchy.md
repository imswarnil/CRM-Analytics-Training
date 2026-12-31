---
title: Predicado de segurança com a hierarquia de funções
nav: Hierarquia de funções
description: Deixe gerentes verem os registros de todos abaixo deles. O passo flatten lista as funções acima de cada proprietário, e o predicado procura a sua.
lang: pt
section: security
number: 4
slug: how-to-follow-the-role-hierarchy
icon: network
permalink: "/pt/security/how-to-follow-the-role-hierarchy/"
video: bMAmFPI1qLY
start: 398.6
end: 481.8
moments:
- at: 398
  label: Sua função está no caminho
- at: 424
  label: O que um vendedor vê
- at: 436
  label: O que um gerente vê
- at: 462
  label: O que a função do topo vê
questions:
- q: Como deixar um gerente ver as oportunidades da equipe toda em um dataset?
  a: Faça flatten do objeto UserRole para cada proprietário ter a lista das funções acima dele, adicione ao dataset e compare essa lista com $User.UserRoleId no predicado.
- q: Para que você usa o flatten em um dataflow?
  a: Para hierarquias, como funções. Ele sobe os níveis e guarda todos os pais de cada registro, como um campo multivalor para filtros e como um caminho legível.
snippets:
- title: Registros próprios ou de funções abaixo de você
  lang: text
  code: '''Owner.Role.Roles'' == "$User.UserRoleId" || ''OwnerId'' == "$User.Id"

    '
- title: Flatten da hierarquia de funções em um dataflow
  lang: json
  code: |
    "Flatten_UserRole": {
      "action": "flatten",
      "parameters": {
        "source": "Extract_UserRole",
        "self_field": "Id",
        "parent_field": "ParentRoleId",
        "multi_field": "Roles",
        "path_field": "RolePath"
      }
    }
links:
- title: 'Salesforce: guia de segurança do Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Um gerente deve ver os próprios registros e os de todos abaixo dele. Um teste só no proprietário não faz isso, porque a linha conhece o dono dela e não o gerente do dono.

Então o dataset precisa de mais um campo: uma lista de todas as funções acima do proprietário. O passo **flatten** (achatar) a cria a partir da hierarquia de funções do Salesforce, e o trabalho a adiciona a cada linha por meio do proprietário.

O predicado passa a ter duas condições com "ou" entre elas:

- a linha é minha, ou
- minha função está na lista de funções acima do proprietário.

Pense em uma equipe pequena em que Zoe responde a Victor e Victor a Maria. Zoe vê só os próprios negócios. Victor vê os dele e os de Zoe. Maria não é dona de nada e ainda assim vê todos, porque a função dela está acima de todos os proprietários.

Mantenha a primeira condição. Sem ela, um vendedor pode não ver os próprios negócios.
