---
title: Como ativar ações em um dataset
description: Ações permitem abrir ou atualizar um registro do Salesforce a partir de um dashboard. Você configura uma vez no dataset, e toda lente e dashboard pode usar.
lang: pt
section: dashboard-actions
number: 1
slug: how-to-turn-on-actions
nav: Ativar ações
icon: mouse-pointer-click
permalink: "/pt/dashboard-actions/how-to-turn-on-actions/"
video: vr5qqwdUbac
start: 4.6
end: 169.6
moments:
- at: 4
  label: O que uma ação dá ao usuário
- at: 44
  label: Quais campos precisam de menu
- at: 87
  label: Ache o dataset por trás do dashboard
- at: 114
  label: O que a página do dataset mostra
- at: 138
  label: Abra o Configure Actions
questions:
- q: Onde você configura ações, no dashboard ou no dataset?
  a: No dataset, para um campo escolhido. Toda lente e dashboard que mostrar esse campo do dataset passa a ter o menu.
- q: O que você precisa saber antes de configurar uma ação?
  a: Em qual campo o usuário vai clicar, qual objeto do Salesforce deve abrir e qual campo do dataset guarda o ID desse registro.
---
Um dashboard mostra um problema, e o usuário quer resolver. Sem ações, ele copia o nome da conta, vai ao Salesforce e procura. Com ações, um pequeno menu ao lado do nome abre o registro.

Você configura isso no **dataset**, não no dashboard. Faça uma vez e o menu aparece em toda lente e dashboard que mostrar o campo daquele dataset.

Primeiro decida quais campos precisam. Pergunte aos usuários ou veja as tabelas que eles mais usam. Nome da conta e nome da oportunidade são os mais comuns.

1. Veja qual dataset o dashboard usa.
2. No Analytics Studio, encontre o dataset, abra o menu dele e escolha **Edit** (editar).
3. A página mostra o nome de API, de onde vêm os dados, onde eles são usados e a segurança.
4. Aperte **Configure Actions** (configurar ações).

Se um dashboard usa dois datasets, cada um precisa da própria configuração. Faça disso o último passo sempre que criar um dataset, depois de definir os rótulos e formatos dos campos.
