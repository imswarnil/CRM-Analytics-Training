---
title: Renomeie e clone uma página de dashboard
nav: Renomear e clonar
description: Renomeie a primeira página do dashboard, clone com todos os widgets no lugar, remova a tabela de uma cópia e ligue Summary a Details.
lang: pt
section: dashboard-pages
number: 2
slug: how-to-rename-and-clone-a-page
icon: copy
permalink: "/pt/dashboard-pages/how-to-rename-and-clone-a-page/"
video: eBN3EyA-wN8
start: 98.0
end: 224.3
moments:
- at: 98
  label: O dashboard antes da mudança
- at: 120
  label: Renomeie a página para Summary
- at: 134
  label: Clone como Details
- at: 160
  label: Apague a tabela e adicione um link
- at: 187
  label: Coloque um ícone no botão
- at: 212
  label: Ligue o botão a Details
questions:
- q: Por que clonar uma página em vez de adicionar uma vazia?
  a: O clone mantém cada widget na mesma posição. Quando o usuário passa de uma página para outra, só a parte que você mudou parece se mover.
- q: Você precisa do mesmo filtro em várias páginas do dashboard. O que você faz?
  a: Coloque o widget de filtro em cada página e faça as cópias usarem a mesma consulta. Assim a seleção continua igual quando o usuário troca de página.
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
---
O ponto de partida é uma página com dois widgets em cima, uma tabela de valores no meio e um gráfico embaixo. O objetivo é uma página de resumo sem a tabela e uma página de detalhes com ela.

1. Abra o menu na aba da página, que no começo se chama Untitled, e renomeie para **Summary**.
2. Abra o menu de novo e escolha clonar a página. A cópia tem os mesmos widgets nos mesmos lugares.
3. Renomeie a cópia para **Details**.
4. Volte para **Summary**, selecione a tabela de valores e apague.
5. Arraste um widget **Link** e suba os outros widgets para preencher o espaço.
6. Escreva o texto do botão, por exemplo "Show Details". Um emoji colado funciona como ícone.
7. Defina o destino do link como **Page in Layout** e escolha **Details**.

Clone antes de começar a apagar. Se você montar a segunda página do zero, pequenas diferenças de posição fazem a tela pular quando as pessoas trocam de página.

Confira em qual aba você está antes de apagar a tabela. Nesse momento, as duas páginas são iguais.
