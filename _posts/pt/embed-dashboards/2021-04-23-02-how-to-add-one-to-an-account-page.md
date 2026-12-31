---
title: Incorpore um dashboard na página de uma conta
description: Edite a página da conta no Lightning App Builder, arraste o componente CRM Analytics Dashboard para ela e escolha o dashboard a mostrar.
lang: pt
section: embed-dashboards
number: 2
slug: how-to-add-one-to-an-account-page
nav: Colocar na página
icon: app-window
permalink: "/pt/embed-dashboards/how-to-add-one-to-an-account-page/"
video: keuwXKOcp1g
start: 138.5
end: 261.4
moments:
- at: 138
  label: 'Duas partes: colocar e filtrar'
- at: 168
  label: Abra uma conta
- at: 200
  label: Edite a página e adicione o componente
- at: 227
  label: Escolha o dashboard certo
- at: 240
  label: Crie um dashboard para este espaço
questions:
- q: Qual ferramenta você usa para colocar um dashboard em uma página de registro?
  a: Lightning App Builder. Abra um registro, escolha Edit Page e arraste o componente CRM Analytics Dashboard para a página. Depois salve e ative a página, se for nova.
- q: Alguns usuários veem o dashboard incorporado e outros veem um erro. Por quê?
  a: A página é visível para todos, mas o dashboard exige licença do CRM Analytics e acesso ao app dele. Esconda o componente dos outros usuários com uma regra de visibilidade.
---
Não é preciso código para colocar um dashboard em uma página de registro.

1. No Salesforce, vá a Accounts (contas) e abra qualquer conta. Se a lista estiver vazia, mude de Recently Viewed para All Accounts.
2. Abra o menu de engrenagem no canto superior direito e escolha **Edit Page** (editar página). O Lightning App Builder abre.
3. Encontre o componente de dashboard de análises na lista à esquerda. Em 2021 ele ainda tinha o nome Einstein Analytics.
4. Arraste até o lugar da página em que você quer.
5. Ele pode selecionar um dashboard que você abriu há pouco. Se não for o certo, procure o seu no painel à direita.

Um dashboard grande, feito para a tela inteira, fica ruim em meia página. Crie um separado para este lugar, com poucos números e um ou dois gráficos.

Neste ponto o dashboard mostra todas as contas juntas. O próximo passo é o filtro que o limita ao registro na tela.
