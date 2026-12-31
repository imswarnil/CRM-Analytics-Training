---
title: 'Predicado de segurança: cada um vê só seus registros'
nav: Só os próprios registros
description: Um predicado de segurança é um filtro que roda em toda consulta. Compare o Id do proprietário com o usuário logado e cada um vê só as suas linhas.
lang: pt
section: security
number: 3
slug: how-to-show-users-only-their-records
icon: user-lock
permalink: "/pt/security/how-to-show-users-only-their-records/"
video: bMAmFPI1qLY
start: 280.2
end: 397.7
moments:
- at: 280
  label: Onde fica o predicado
- at: 301
  label: Aprenda com o app de vendas
- at: 326
  label: Um filtro fixo
- at: 338
  label: Só os registros que você possui
- at: 367
  label: Quem vê qual linha
questions:
- q: Como um predicado de segurança decide quais linhas um usuário recebe?
  a: É um filtro guardado no dataset e adicionado a toda consulta. Uma linha só volta se a condição for verdadeira para o usuário que pergunta.
- q: Você mudou o predicado no dataflow, mas nada mudou no dataset. Por quê?
  a: O predicado do trabalho só é usado quando o dataset é criado pela primeira vez. Depois disso, você precisa editar no próprio dataset.
snippets:
- title: Só o proprietário vê a linha
  lang: text
  code: '''OwnerId'' == "$User.Id"

    '
- title: 'Um filtro fixo: todos veem um país'
  lang: text
  code: '''BillingCountry'' == "Hungary"

    '
links:
- title: 'Salesforce: guia de segurança do Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Um predicado de segurança é um filtro no dataset que ninguém consegue desligar. Toda lente e todo dashboard que lê o dataset o recebe.

Para ver ou mudar um, edite o dataset e procure o campo do predicado de segurança. Se você tiver o app Sales Analytics, abra um dos datasets dele. Eles vêm com exemplos funcionando, com os quais dá para aprender.

Há dois tipos simples:

- **Um filtro fixo.** Todos veem só certas linhas, por exemplo de um país. É raro.
- **Propriedade do registro.** O `OwnerId` da linha é comparado com o Id de quem está logado. Se você é dono de duas oportunidades, vê duas, e se não é dono de nenhuma, não vê nada.

O valor `$User.Id` é preenchido para cada usuário quando a consulta roda, então uma linha serve para todos.

Uma armadilha: quando o dataset já existe, um predicado novo na receita ou no dataflow não tem efeito. Mude no dataset e também no trabalho.
