---
title: Adicione a aba Analytics e crie seu primeiro app
nav: Aba Analytics e app
description: Coloque a aba Analytics em um app do Salesforce para os usuários acharem, depois crie um app em branco para seu trabalho e controle quem pode abrir.
lang: pt
section: explore-data
number: 1
slug: how-to-create-your-first-app
icon: panel-top
permalink: "/pt/explore-data/how-to-create-your-first-app/"
video: G3NLtd5A1VM
start: 15.9
end: 171.8
moments:
- at: 15
  label: A aba não aparece no Sales
- at: 55
  label: Adicione à barra de navegação
- at: 85
  label: Crie um app em branco
- at: 131
  label: Compartilhe o app
questions:
- q: Os usuários dizem que não acham o CRM Analytics no Salesforce. O que você confere?
  a: Confira primeiro a licença e o conjunto de permissões. Depois adicione a aba Analytics ao app Lightning que eles usam ou mostre o Analytics Studio no App Launcher.
- q: O que acontece quando você compartilha um app com uma função (role)?
  a: Quem está nessa função pode abrir os dashboards, lentes e datasets do app com o nível de acesso que você deu. A segurança em nível de linha do dataset ainda limita quais linhas cada um vê.
links:
- title: 'Trailhead: criar apps do CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_apps_basics/wave_apps_creating_wave_apps
---
A maioria dos usuários não vai procurar análise no App Launcher. Coloque onde eles já trabalham:

1. Abra o app do Salesforce que eles usam, como o Sales.
2. Selecione o lápis no fim da barra de navegação.
3. Adicione **Analytics**, arraste para mais alto na lista e salve.

Isso muda só a sua barra de navegação. Para dar a aba a todos, um administrador a adiciona ao app no App Manager.

Depois, crie um lugar para o seu trabalho. No Analytics Studio, escolha **Create**, depois **App**, depois um app em branco, e dê um nome. Ele começa vazio. Mais tarde vai guardar datasets, lentes e dashboards.

Um app é mais que uma pasta. O botão **Share** (compartilhar) dele decide quem entra: usuários individuais, grupos ou funções do Salesforce. Quem não tem acesso não recebe um erro. O app simplesmente não está na lista, e por isso "não consigo ver o dashboard" muitas vezes quer dizer "o app não foi compartilhado comigo".

Planeje os apps pensando nas pessoas que os usam, não nos datasets.
