---
title: Use as regras de compartilhamento do Salesforce em um dataset
nav: Herdar compartilhamento
description: A herança de compartilhamento aplica as regras de um objeto do Salesforce a um dataset. Veja onde ligar, os limites e por que precisa de reserva.
lang: pt
section: security
number: 2
slug: how-to-use-salesforce-sharing-rules
icon: share-2
permalink: "/pt/security/how-to-use-salesforce-sharing-rules/"
video: bMAmFPI1qLY
start: 134.7
end: 280.3
moments:
- at: 134
  label: Ative no Setup
- at: 179
  label: Defina no dataset
- at: 209
  label: Conheça os limites
- at: 236
  label: Tente antes de um predicado
- at: 249
  label: Use os dois juntos
questions:
- q: Por que um dataset com herança de compartilhamento ainda precisa de um predicado de segurança?
  a: O compartilhamento não pode ser aplicado a usuários com acesso a muitíssimos registros. Para eles, quem decide é o predicado, e o valor padrão "false" não mostra linhas.
- q: O que um dataset precisa conter para a herança de compartilhamento funcionar?
  a: O Id do objeto cujo compartilhamento ele segue, por exemplo o Id da oportunidade, se Opportunity for a fonte do compartilhamento.
links:
- title: 'Salesforce: guia de segurança do Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Seu administrador do Salesforce já decidiu quem pode ver cada oportunidade. A herança de compartilhamento faz um dataset seguir essas regras, então você não precisa escrevê-las de novo.

Você liga em dois lugares:

1. No Setup, abra **Analytics**, depois **Settings**, e selecione **Inherit sharing from Salesforce** (herdar o compartilhamento do Salesforce). Em orgs novas já vem ligado.
2. Edite o dataset e escolha a **sharing source** (fonte do compartilhamento), por exemplo Opportunity. O Id desse objeto precisa estar no dataset.

Se você usa a sincronização de dados, ative também o compartilhamento do objeto em **Connect**.

Não serve para todo caso. Só alguns objetos têm suporte, e usuários que veem muitíssimos registros não são cobertos. O vídeo fala em cerca de 3.000 linhas, então confira o limite atual. Os trabalhos também demoram um pouco mais.

Para usuários que não são cobertos, o predicado de segurança assume. O padrão dele com compartilhamento é `false`, que significa nenhuma linha. Então gerentes podem ver um dashboard vazio enquanto a equipe vê dados. Escreva um predicado de verdade para eles.
