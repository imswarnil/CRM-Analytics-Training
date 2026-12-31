---
title: "Crie um conjunto de permissões limitado"
description: "Crie um conjunto de permissões para usar, criar e baixar dashboards sem mexer em dataflows ou conexões e depois atribua aos usuários."
lang: pt
section: setup
number: 8
slug: how-to-create-a-limited-permission-set
nav: "Criar acesso limitado"
icon: user-plus
permalink: /pt/setup/how-to-create-a-limited-permission-set/
video: "0UrasqsdHXU"
start: 518
end: 639
moments:
  - at: 518
    label: "Crie um novo conjunto de permissões"
  - at: 551
    label: "Escolha as permissões do sistema"
  - at: 596
    label: "Atribua aos usuários"
questions:
  - q: "De quais permissões precisa quem cria dashboards?"
    a: "Use Analytics, criar e editar dashboards e criar apps. Adicione a permissão para editar receitas e dataflows só se a pessoa também preparar dados."
  - q: "Por que criar seu próprio conjunto de permissões em vez de usar o padrão?"
    a: "Os conjuntos padrão podem dar demais ou de menos. O seu dá só o que uma função precisa e é fácil de revisar."
---
O Salesforce oferece um conjunto padrão de administrador e um de usuário. Um costuma ser demais e o outro, de menos, então você cria o seu, no meio do caminho.

1. Na Configuração, busque Permission Sets e escolha New.
2. Dê um nome que diga o que ele permite, como "Acesso limitado ao CRM Analytics".
3. Abra **System Permissions** e escolha Edit.
4. Marque o que a função precisa. No exemplo: usar o Analytics, criar apps, criar dashboards e baixar dados.
5. Deixe de fora o que ela não precisa, aqui editar dataflows e adicionar conexões.
6. Salve e atribua o conjunto aos seus usuários.

Esses usuários ainda precisam da licença de conjunto de permissões. Se já existem no Salesforce, a licença e este conjunto são tudo o que você adiciona na Configuração.

Teste o conjunto antes de distribuir. Entre como um usuário de teste e experimente as duas listas: o que deve funcionar e o que deve estar bloqueado. Um administrador que testa com a própria conta vê tudo funcionando e não aprende nada.
