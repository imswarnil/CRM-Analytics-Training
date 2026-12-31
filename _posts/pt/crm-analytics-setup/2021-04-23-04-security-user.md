---
title: "Usuário de segurança do Analytics: o que faz"
description: "Ele permite a prévia das receitas e lê campos de usuário para os predicados de segurança, que definem as linhas que cada pessoa vê. Nunca o exclua."
lang: pt
section: crm-analytics-setup
number: 4
slug: security-user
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
---
