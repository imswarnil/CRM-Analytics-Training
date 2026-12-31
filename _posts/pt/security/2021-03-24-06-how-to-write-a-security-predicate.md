---
title: 'Sintaxe do predicado de segurança: aspas e espaços'
nav: Sintaxe do predicado
description: Aspas simples para o campo, aspas duplas para o valor, um espaço de cada lado do operador. As regras de sintaxe que evitam erros no predicado.
lang: pt
section: security
number: 6
slug: how-to-write-a-security-predicate
icon: quote
permalink: "/pt/security/how-to-write-a-security-predicate/"
video: bMAmFPI1qLY
start: 603.5
end: 674.8
moments:
- at: 603
  label: Como fica o caminho de funções
- at: 632
  label: Espaços, aspas e escapes
- at: 645
  label: Ache o guia de segurança
questions:
- q: Por que o predicado 'Amount'>100 falha?
  a: Precisa haver pelo menos um espaço de cada lado do operador. A forma correta é 'Amount' > 100.
- q: Como você testa um predicado de segurança antes de os usuários verem o dataset?
  a: Entre como usuários de tipos diferentes, por exemplo um vendedor, um gerente e alguém sem registros, e compare a contagem de linhas com o Salesforce.
snippets:
- title: O mesmo predicado em dois lugares
  lang: text
  code: |
    On the dataset's edit page:
    'OwnerId' == "$User.Id"

    Inside dataflow JSON:
    "rowLevelSecurityFilter": "'OwnerId' == \"$User.Id\""
- title: Duas condições com parênteses
  lang: text
  code: '(''Amount'' > 4000 || ''StageName'' == "Closed Won") && ''Region'' == "EMEA"

    '
links:
- title: 'Salesforce: guia de segurança do Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
Predicados são curtos, e um caractere faltando os quebra. Estas são as regras mais importantes:

- O nome do campo vai entre **aspas simples**, um valor de texto entre **aspas duplas**.
- Coloque um **espaço** de cada lado de `==`, `>`, `&&` e `||`.
- A expressão toda **diferencia maiúsculas e minúsculas**: nomes de campos e valores.
- Ela pode ter no máximo 5.000 caracteres.
- Um apóstrofo dentro de um nome precisa de uma barra invertida antes.

Quando você escreve o predicado no JSON de um dataflow, ele fica dentro de um texto que já tem aspas duplas. As de dentro precisam de uma barra invertida ali. Na página de edição do dataset, não, então uma linha copiada de um lugar para o outro precisa ser ajustada.

Um erro nem sempre é avisado quando você salva. Os usuários podem ser os primeiros a encontrá-lo, como um erro em todos os gráficos. Então abra uma lente no dataset logo depois de cada mudança.

A lista completa de operadores está no fim do guia de segurança da Salesforce.
