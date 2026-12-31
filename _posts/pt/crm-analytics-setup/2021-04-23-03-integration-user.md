---
title: "Usuário de integração do Analytics: o que faz"
description: "O CRM Analytics lê os dados do Salesforce com o usuário de integração. Dê a ele acesso de leitura a objetos e campos personalizados e nunca o exclua."
lang: pt
section: crm-analytics-setup
number: 3
slug: integration-user
icon: plug
permalink: /pt/crm-analytics-setup/integration-user/
video: "0UrasqsdHXU"
start: 124
end: 233
moments:
  - at: 124
    label: "Quem lê seus dados do Salesforce"
  - at: 160
    label: "Dê acesso aos campos personalizados"
  - at: 190
    label: "O idioma dele define os valores dos seus dados"
questions:
  - q: "A sincronização falha porque não consegue ler um campo. Qual é a causa provável?"
    a: "O usuário de integração não tem acesso de leitura a esse campo. Dê a ele acesso em nível de campo e execute a sincronização de novo."
  - q: "O usuário de integração pode ler muitos registros. Como você mantém os dados privados?"
    a: "O acesso dele define só o que entra. Use o compartilhamento de apps e a segurança em nível de linha do dataset para limitar o que cada pessoa vê."
---
