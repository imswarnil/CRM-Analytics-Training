---
title: "Usuário de integração do Analytics: o que faz"
description: "O CRM Analytics lê os dados do Salesforce com o usuário de integração. Dê a ele acesso de leitura a objetos e campos personalizados e nunca o exclua."
lang: pt
section: setup
number: 3
slug: what-the-integration-user-does
nav: "Usuário de integração"
icon: plug
permalink: /pt/setup/what-the-integration-user-does/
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
links:
  - title: "Trailhead: segurança de dados no CRM Analytics"
    url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
---
Quando o CRM Analytics copia dados do Salesforce, ele precisa de um usuário para ler esses dados. É o usuário de integração do Analytics (Analytics Integration User). O Salesforce cria esse usuário para você. Não o exclua, ou as cargas de dados vão parar de funcionar.

Por padrão, ele pode ler a maioria dos objetos e campos padrão. Os personalizados ele não vê automaticamente. Quando você adicionar um objeto ou campo personalizado:

1. Dê ao usuário de integração acesso de leitura ao objeto.
2. Dê acesso de leitura a cada campo, pela segurança em nível de campo.
3. Rode a sincronização de novo e veja se há avisos.

É a primeira coisa a conferir quando uma sincronização reclama de um campo que você mesmo vê sem problema. O seu acesso não conta aqui.

Esse usuário tem um segundo efeito que surpreende. O idioma dele define o idioma dos **valores** carregados, como as fases das oportunidades. Se as fases chegam em inglês e deveriam estar em português, veja o idioma e a localidade desse usuário. Títulos e cabeçalhos dos dashboards não dependem dele.
