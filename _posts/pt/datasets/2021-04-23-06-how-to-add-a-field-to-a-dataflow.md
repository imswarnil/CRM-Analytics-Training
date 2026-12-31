---
title: Adicione um campo que falta a um dataset feito por um dataflow
nav: Campo esquecido
description: Esqueceu um campo no criador de datasets? Edite o nó digest no dataflow, repasse o campo ao nó register, depois atualize e execute de novo.
lang: pt
section: datasets
number: 6
slug: how-to-add-a-field-to-a-dataflow
icon: circle-plus
permalink: "/pt/datasets/how-to-add-a-field-to-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1309.0
end: 1442.2
moments:
- at: 1309
  label: O que roda quando você cria
- at: 1369
  label: Adicione um campo esquecido
- at: 1385
  label: Repasse o campo e execute de novo
questions:
- q: Você adiciona um campo ao nó digest de um dataflow, mas ele falta no dataset. Por quê?
  a: Ou a mudança não foi repassada aos nós seguintes, ou o dataflow não foi atualizado e executado de novo. Um dataset só muda depois de uma execução bem-sucedida.
- q: Você cria um dataset no criador sobre um dataflow compartilhado. O que roda?
  a: O dataflow inteiro, não só os seus nós novos. Pode demorar mais do que você espera, então talvez prefira um dataflow seu enquanto testa.
---
O criador de datasets não consegue levar você de volta à tela de campos. Para adicionar um campo depois, você edita o dataflow em que ele gravou.

1. Abra o dataflow e ache o nó digest que lê o objeto, por exemplo Account.
2. Abra **Select Fields**, marque o campo que falta e salve.
3. Quando ele perguntar se deve propagar o campo, aceite. O campo então chega ao nó register no final.
4. Atualize o dataflow.
5. Execute de novo. O dataset só muda depois dessa execução.

Para achar seus nós, busque o nome do seu nó register e depois volte até os nós digest dele.

Lembre que criar um dataset no criador inicia o dataflow inteiro. Se ele for compartilhado, tudo nele roda. Mais tarde você pode querer um dataflow próprio para desenvolvimento e testes.
