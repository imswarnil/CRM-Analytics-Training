---
title: Abra um registro do Salesforce a partir de um dashboard
description: 'Configure uma ação no nome da oportunidade: escolha o objeto, o campo com o ID do registro e se o usuário pode abrir o registro ou usar ações rápidas.'
lang: pt
section: dashboard-actions
number: 2
slug: how-to-open-a-salesforce-record
nav: Abrir um registro
icon: external-link
permalink: "/pt/dashboard-actions/how-to-open-a-salesforce-record/"
video: vr5qqwdUbac
start: 169.5
end: 283.0
moments:
- at: 169
  label: Escolha o campo em que se clica
- at: 183
  label: Escolha o objeto a abrir
- at: 197
  label: O dataset precisa ter o ID do registro
- at: 223
  label: Campos de exibição
- at: 247
  label: Abrir o registro ou usar ações rápidas
questions:
- q: Uma ação não abre nada ou abre o registro errado. O que você confere primeiro?
  a: Confira o campo de ID do registro na configuração da ação. Ele precisa ter o ID do objeto que você escolheu, como Opportunity ID para Opportunity.
- q: Um usuário consegue editar um registro por uma ação de dashboard sem ter acesso a ele?
  a: Não. A ação roda com o acesso do próprio usuário no Salesforce. Se ele não pode abrir ou editar o registro no Salesforce, a ação não muda isso.
snippets:
- title: Configurações para o nome da oportunidade
  lang: text
  code: |
    Dataset field:              Opportunity Name
    Salesforce object:          Opportunity
    Record ID field:            Opportunity ID
    Display fields:             Opportunity Name
    Open Salesforce record:     on
    Perform Salesforce actions: all actions
---
O objetivo: sempre que alguém vir o nome de uma oportunidade, poder ir até ela.

Em **Configure Actions**, escolha o campo Name e preencha o painel:

1. **Salesforce object** (objeto do Salesforce): o tipo de registro que você quer abrir, aqui Opportunity.
2. **Record ID field** (campo de ID do registro): o campo do dataset que guarda o ID desse registro, aqui Opportunity ID.
3. **Display fields** (campos de exibição): o que mostrar se o usuário precisar escolher entre vários registros. Aqui um nome leva a uma oportunidade, então só o nome basta.
4. **Open Salesforce record** (abrir registro): ative.
5. **Perform Salesforce actions** (executar ações do Salesforce): permita todas as ações rápidas do objeto ou escolha algumas.

Há também opções para registros em várias orgs e para uma URL personalizada com valores da linha.

A maioria das falhas vem do ID. Se a receita removeu Opportunity ID para poupar espaço, a ação não tem o que abrir. Mantenha o campo de ID no dataset mesmo que nenhum gráfico mostre.
