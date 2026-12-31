---
title: Mostre e esconda uma tabela com páginas de dashboard
nav: Mostrar e esconder
description: Ligue duas páginas com os botões Show Details e Hide Details, para que a tabela pareça abrir e fechar. Depois teste os dois botões na prévia.
lang: pt
section: dashboard-pages
number: 3
slug: how-to-show-and-hide-a-table
icon: eye
permalink: "/pt/dashboard-pages/how-to-show-and-hide-a-table/"
video: eBN3EyA-wN8
start: 218
end: 335
moments:
- at: 218
  label: Abra espaço para o segundo botão
- at: 245
  label: Ligue Details de volta a Summary
- at: 258
  label: Teste os dois botões na prévia
- at: 300
  label: Faça uma imagem clicável
questions:
- q: Como mostrar ou esconder um widget em um dashboard sem escrever código?
  a: Faça duas páginas iguais, exceto por esse widget, e ligue-as com widgets de link que vão para uma página do layout.
- q: Como fazer uma imagem de um dashboard abrir outra página?
  a: Coloque a imagem como fundo de um contêiner e ponha um widget de link transparente por cima. O usuário clica no link, mas vê a imagem.
snippets:
- title: Um widget de link que abre outra página (JSON do dashboard)
  lang: json
  code: |
    "link_1": {
      "type": "link",
      "parameters": {
        "destinationType": "page",
        "destinationLink": { "name": "details" },
        "includeState": false,
        "text": "Show Details",
        "textAlignment": "center",
        "textColor": "#44A2F5",
        "fontSize": 12
      }
    }
links:
- title: 'Salesforce Developers: exemplo de JSON de dashboard'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-wave-designer.html
---
As duas páginas já existem. Falta o caminho entre elas.

1. Em **Summary**, selecione o widget de link, escolha **Page in Layout** (página no layout) como destino e selecione **Details**.
2. Abra **Details**. Mantenha a tabela e desça os widgets para abrir espaço para um botão.
3. Adicione um widget de link com o texto "Hide Details" e aponte para **Summary**.
4. Veja a prévia do dashboard e aperte os dois botões.

Coloque os dois botões exatamente no mesmo lugar. Assim o olho vê um só botão que muda de texto, e a tabela parece abrir e fechar.

Se um botão não fizer nada, confira primeiro o destino. Um widget de link novo não tem página definida, e é fácil esquecer isso na segunda página.

A mesma ideia funciona com uma imagem. Dê uma imagem de fundo a um contêiner, coloque um link transparente por cima, e um clique na imagem leva o usuário para onde você quiser.
