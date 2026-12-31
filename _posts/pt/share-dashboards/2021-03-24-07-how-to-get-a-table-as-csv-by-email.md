---
title: Receba uma tabela em CSV por e-mail
description: Assine uma tabela de dashboard e as linhas chegam como arquivo CSV anexado ao e-mail agendado. Precisa de uma permissão extra e tem limites.
lang: pt
section: share-dashboards
number: 7
slug: how-to-get-a-table-as-csv-by-email
nav: Tabelas por e-mail
icon: file-spreadsheet
permalink: "/pt/share-dashboards/how-to-get-a-table-as-csv-by-email/"
video: O3VOuWrCsIY
start: 1000.4
end: 1143.8
moments:
- at: 1000
  label: Tabelas funcionam diferente
- at: 1037
  label: A permissão extra
- at: 1076
  label: Um arquivo CSV no e-mail
- at: 1100
  label: Limites de tamanho e de tabelas
questions:
- q: Um usuário consegue assinar gráficos, mas não tabelas. O que falta?
  a: Tabelas mandam dados de verdade para fora da org, então exigem mais que a permissão de assinar. Adicione a permissão Download CRM Analytics Data por um conjunto de permissões.
- q: Que risco você levanta antes de liberar assinaturas de tabelas?
  a: O CSV sai do Salesforce e pode ser encaminhado a qualquer pessoa, então o compartilhamento do app não o protege mais. Dê a permissão só a quem precisa e mantenha campos sensíveis fora da tabela.
---
Você pode assinar uma tabela como um gráfico, mas o resultado é diferente. Um gráfico chega como imagem. Uma tabela chega como um **arquivo CSV** anexado ao e-mail, com os dados dentro.

Como linhas saem da org, a permissão normal de assinatura não basta. Se a opção de assinar não aparecer em uma tabela:

1. No Setup, crie um pequeno conjunto de permissões só para isso.
2. Ative a permissão extra.
3. Atribua aos usuários que precisam do arquivo.
4. Peça que atualizem a página e abram o menu da tabela de novo.

O vídeo mostra uma permissão com nome próprio para assinatura de tabelas. O Trailhead hoje lista **Download CRM Analytics Data** como a que você precisa.

Há limites. O vídeo fala em cerca de 3 MB por arquivo, além de um limite de tabelas em uma assinatura. Confira na Salesforce Help os números de hoje antes de prometer isso a uma equipe.

Se alguém quer uma exportação completa toda noite, use uma conexão de saída ou outra integração.
