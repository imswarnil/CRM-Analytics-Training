---
title: Deixe alguns usuários verem todas as linhas de um dataset
nav: Usuários que veem tudo
description: 'Dê acesso total a dez pessoas sem mudar funções: um campo no usuário, um campo constante no dataset e mais uma linha no predicado.'
lang: pt
section: security
number: 5
slug: how-to-let-some-users-see-all-rows
icon: scan-eye
permalink: "/pt/security/how-to-let-some-users-see-all-rows/"
video: bMAmFPI1qLY
start: 477.1
end: 603.8
moments:
- at: 477
  label: Quem precisa ver tudo
- at: 501
  label: Adicione um campo ao objeto User
- at: 537
  label: Preencha para dez pessoas
- at: 549
  label: Adicione o mesmo valor a cada linha
questions:
- q: Um analista baixo na hierarquia precisa ver todas as linhas. Como fazer sem uma função nova?
  a: Adicione em User um campo que marca essas pessoas, um campo constante com o mesmo valor em cada linha e um "ou" no predicado que compara os dois.
- q: Um predicado usa um campo personalizado de User e as consultas agora falham. O que você confere?
  a: O Analytics Cloud Security User precisa de acesso de leitura a esse campo, porque o CRM Analytics o lê com esse usuário.
snippets:
- title: Proprietário, hierarquia de funções ou acesso total
  lang: text
  code: '''OwnerId'' == "$User.Id" || ''Owner.Role.Roles'' == "$User.UserRoleId" || ''SeeAll'' == "$User.See_All_Data__c"

    '
---
Na maioria das empresas, algumas pessoas precisam ver tudo, mesmo sem estar no topo: um analista de operações, um parceiro de finanças, um administrador. Não as mova na hierarquia de funções por isso. Use uma flag.

1. Adicione um campo ao objeto **User**, por exemplo `See_All_Data__c`.
2. Defina como `Yes` para as dez pessoas e deixe vazio para as outras.
3. Na receita ou no dataflow, adicione um campo `SeeAll` com o valor `Yes` a **cada** linha.
4. Adicione uma terceira condição ao predicado: o `SeeAll` da linha é igual ao `See_All_Data__c` do usuário.

Todas as linhas dizem Yes. Para as dez pessoas, a condição é verdadeira em cada linha, então elas veem todas. Para as demais, é falsa, e as condições de proprietário e função decidem como antes.

Dê ao Security User acesso de leitura ao campo novo, ou o predicado não consegue lê-lo.

Depois de mudar a flag, a pessoa precisa sair e entrar de novo. O valor é lido uma vez por sessão.
