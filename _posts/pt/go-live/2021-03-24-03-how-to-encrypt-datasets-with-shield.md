---
title: Como criptografar datasets com o Shield
nav: Criptografar com Shield
description: Datasets podem ser criptografados em repouso se a empresa tiver o Salesforce Shield. Eles usam chave própria, e chaves antigas ficam para ler os antigos.
lang: pt
section: go-live
number: 3
slug: how-to-encrypt-datasets-with-shield
icon: lock
permalink: "/pt/go-live/how-to-encrypt-datasets-with-shield/"
video: "-_XMAbPTbW4"
start: 209.7
end: 260.8
moments:
- at: 209
  label: Você precisa do Shield
- at: 231
  label: Uma chave separada para datasets
- at: 245
  label: O que acontece quando a chave muda
questions:
- q: A criptografia do Shield controla quais linhas um usuário vê?
  a: Não. Ela protege os dados armazenados contra quem acessar os arquivos. O que os usuários veem continua sendo decidido por permissões, compartilhamento do app e predicado de segurança.
- q: O que acontece com datasets antigos quando você cria uma nova chave de criptografia?
  a: A chave antiga é arquivada, não apagada, então os datasets criptografados com ela ainda podem ser lidos. Os dados novos são criptografados com a chave nova.
links:
- title: 'Trailhead: comece com o Shield Platform Encryption'
  url: https://trailhead.salesforce.com/content/learn/modules/spe_admins/spe_admins_get_started
---
Algumas empresas, como bancos e hospitais, precisam criptografar os dados armazenados com uma chave que elas controlam. O CRM Analytics oferece isso para datasets pelo **Shield Platform Encryption**, um produto pago da Salesforce.

Com o Shield, você cria uma chave para Analytics em Setup. Ela é separada da chave dos campos normais do Salesforce, então ligar uma não liga a outra.

Você pode mudar a chave depois. Digamos que dez datasets foram gravados com a chave antiga. Ela fica no arquivo, então os dez ainda podem ser abertos. Os dados gravados depois da mudança usam a nova. Nunca destrua uma chave antiga enquanto um dataset ainda precisar dela, porque sem a chave esses dados não podem ser lidos.

Não confunda criptografia com acesso. A criptografia protege os arquivos no armazenamento. Um usuário que pode abrir um dataset vê valores normais e legíveis. Para esconder linhas dos usuários, você ainda precisa de compartilhamento ou de um predicado de segurança.
