---
title: 'Depure um binding: colchete faltando e outros erros'
description: 'O binding de result novo dá erro. Siga um jeito calmo de conferir um binding: o ID da consulta, os nomes dos campos, as aspas e cada colchete.'
lang: pt
section: bindings
number: 22
slug: how-to-find-the-mistake
nav: Ache o erro
icon: search
permalink: "/pt/bindings/how-to-find-the-mistake/"
video: _PUHjhqmH9I
start: 495.1
end: 710.0
moments:
- at: 495
  label: O primeiro teste falha
- at: 511
  label: Confira os nomes
- at: 568
  label: Ache o colchete que falta
- at: 601
  label: O filtro funciona
- at: 629
  label: Adicione a todos os gráficos
- at: 655
  label: Olhe a contagem de linhas e a velocidade
questions:
- q: Um binding mostra um erro. Em que ordem você confere?
  a: Primeiro o ID da consulta, depois os nomes dos campos, depois as aspas e colchetes e por último se o formato serve à propriedade. Comparar com um binding que funciona é o teste mais rápido.
- q: Você adicionou um binding de result a um gráfico. Por que os outros não reagem?
  a: O binding é um filtro dentro de uma consulta. Cada consulta que deve seguir o clique precisa da própria cópia.
snippets:
- title: O erro e a correção
  lang: js
  code: |
    // the square bracket after the field is not closed
    column(Result_Step_1.result, ["Opportunity.Name").asObject()

    // correct
    column(Result_Step_1.result, ["Opportunity.Name"]).asObject()
links:
- title: Erros de interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
O binding é digitado à mão e o widget mostra um erro. Acontece com todo mundo. Confira em uma ordem fixa em vez de mudar coisas ao acaso:

1. **O ID da consulta.** Busque no arquivo. Se a única ocorrência é seu binding, o ID está errado.
2. **Os nomes dos campos.** Compare com a consulta de origem, incluindo maiúsculas e pontos.
3. **As aspas.** Dentro do JSON, cada uma precisa de uma barra invertida.
4. **Os colchetes.** A função `column` precisa de um colchete e um parêntese no final, antes de `.asObject()`. Um deles faltava aqui.

Depois da correção, um clique em "Accessories" mostra só os setores com negócios com acessórios.

Funciona em um gráfico só. Copie o filtro para cada consulta de oportunidades que deve seguir o clique.

Não adicione demais. Cada clique roda a consulta escondida primeiro e os gráficos depois, e os usuários sentem essa espera. Uma consulta escondida pode servir a vários gráficos.
