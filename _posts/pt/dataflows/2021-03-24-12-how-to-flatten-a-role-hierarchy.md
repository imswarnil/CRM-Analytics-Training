---
title: 'Flatten em uma hierarquia de funções: como funciona'
description: O nó flatten escreve todos os gerentes acima de uma função em um campo. Veja como uma tabela pai e filho vira um caminho e por que a segurança usa.
lang: pt
section: dataflows
number: 12
slug: how-to-flatten-a-role-hierarchy
nav: Achatar uma hierarquia
icon: network
permalink: "/pt/dataflows/how-to-flatten-a-role-hierarchy/"
video: RMf50gmKnng
start: 925.9
end: 1215.1
moments:
- at: 925
  label: Quando você precisa do flatten
- at: 976
  label: Uma pequena hierarquia no papel
- at: 1017
  label: A mesma hierarquia como tabela
- at: 1046
  label: O que o flatten adiciona
- at: 1121
  label: Junte o caminho ao seu dataset
- at: 1169
  label: Como gerentes veem as linhas da equipe
questions:
- q: O que a transformação flatten faz?
  a: 'Ela lê uma tabela de nós e pais e dá a cada nó dois campos novos: uma lista multivalor de todos acima dele e o mesmo caminho como texto.'
- q: Como deixar gerentes verem os registros de todos abaixo deles?
  a: Faça flatten da hierarquia de funções, junte as funções ao proprietário de cada registro e escreva um predicado de segurança que verifica se a função do usuário está na lista.
- q: Que outras hierarquias além de funções dá para achatar?
  a: Qualquer uma com um campo pai, como contas pai, famílias de produtos ou territórios.
snippets:
- title: Flatten das funções de usuário
  lang: json
  code: |
    {
      "Flatten_UserRole": {
        "action": "flatten",
        "parameters": {
          "source": "Extract_UserRole",
          "self_field": "Id",
          "parent_field": "ParentRoleId",
          "multi_field": "Roles",
          "path_field": "RolePath",
          "include_self_id": false
        }
      }
    }
links:
- title: 'Salesforce Ben: visão geral das transformações de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
No Salesforce, cada função conhece só o pai direto. Uma tabela diz que Z responde a V, e V a M, mas nenhuma linha diz que Z também está abaixo de M.

O flatten sobe essa escada e escreve o caminho inteiro em uma linha. Para Z, o resultado é "V, M". Para uma função no topo, não há ninguém acima.

Fica útil quando você junta isso aos seus dados:

1. Leia as funções de usuário e faça flatten.
2. Junte o resultado aos usuários pela função.
3. Junte os usuários às oportunidades pelo proprietário.

Agora cada oportunidade carrega a lista de funções acima do proprietário. M pode não ter nenhum negócio, mas a função de M está em cada linha da equipe, então uma regra de segurança pode deixar M vê-las.

Uma configuração causa confusão. Por padrão, a lista tem só as funções acima, não a própria. Ligue **Include self ID** (incluir o próprio ID) se precisar das duas, ou inclua o proprietário do registro na sua regra de segurança.
