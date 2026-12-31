---
title: "Usuário de segurança do Analytics: o que faz"
description: "Ele permite a prévia das receitas e lê campos de usuário para os predicados de segurança, que definem as linhas que cada pessoa vê. Nunca o exclua."
lang: pt
section: crm-analytics-setup
number: 4
slug: security-user
nav: "Usuário de segurança"
icon: lock
permalink: /pt/crm-analytics-setup/security-user/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "Prévia das receitas"
  - at: 265
    label: "Predicados de segurança em nível de linha"
  - at: 294
    label: "Acesso a campos de usuário personalizados"
questions:
  - q: "O que é um predicado de segurança?"
    a: "Um filtro em um dataset que define quais linhas cada usuário vê. Por exemplo, 'OwnerId' == \"$User.Id\" mostra a cada pessoa só os registros que pertencem a ela."
  - q: "Qual é a diferença entre o usuário de integração e o usuário de segurança?"
    a: "O usuário de integração lê os dados do Salesforce e leva para o CRM Analytics. O usuário de segurança lê campos do objeto User para os predicados de segurança."
snippets:
  - title: "Predicado de segurança: mostrar só os meus registros"
    lang: text
    code: |
      'OwnerId' == "$User.Id"
  - title: "Predicado de segurança: meus registros ou os da minha região"
    lang: text
    code: |
      'OwnerId' == "$User.Id" || 'Region' == "$User.Region__c"
links:
  - title: "Trailhead: segurança de dados no CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
O usuário de segurança do Analytics (Analytics Security User) é o segundo usuário especial que o Salesforce cria. O vídeo dá a ele duas tarefas.

A primeira é a prévia das receitas. Enquanto monta uma receita, você vê linhas de exemplo em cada etapa, e Ziad explica que é esse usuário que lê essas linhas.

A segunda importa mais: a segurança em nível de linha. Um **predicado de segurança** é um filtro em um dataset. Ele compara uma coluna dos dados com um campo da pessoa que está olhando. É assim que duas pessoas abrem o mesmo dashboard e uma vê 1.000 linhas enquanto a outra vê 2.000.

Para fazer a comparação, o CRM Analytics lê o objeto User por meio do usuário de segurança. Campos de usuário padrão funcionam na hora. Se o seu predicado usa um campo personalizado, como uma região no usuário, primeiro dê ao usuário de segurança acesso de leitura a esse campo.

Nunca exclua esse usuário. A aba Exemplos de código tem dois predicados para começar. O lado esquerdo é uma coluna do dataset, e o direito é um campo do usuário.
