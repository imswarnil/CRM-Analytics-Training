---
title: Binding do valor e do rótulo de uma linha de referência
description: Use um binding de result no valor da linha de referência e um de selection com texto padrão no rótulo, depois junte os dois e arredonde o número.
lang: pt
section: bindings
number: 19
slug: how-to-make-a-dynamic-reference-line
nav: Binding valor e rótulo
icon: ruler
permalink: "/pt/bindings/how-to-make-a-dynamic-reference-line/"
video: gGfPFYeHgh8
start: 1312.2
end: 1854.0
moments:
- at: 1312
  label: Ache a linha de referência no JSON
- at: 1403
  label: Pegue a sintaxe de exemplo
- at: 1489
  label: Faça o binding do valor
- at: 1562
  label: Confira o ID e o nome do campo
- at: 1611
  label: Rótulo a partir do setor selecionado
- at: 1675
  label: Texto quando nada está selecionado
- at: 1727
  label: Dois bindings em um rótulo
- at: 1802
  label: Arredonde o número
questions:
- q: Uma propriedade de texto pode conter dois bindings?
  a: Sim. Escreva texto normal e coloque cada binding nas próprias chaves duplas. O texto final os junta.
- q: Onde você arredonda um número que um binding mostra em um texto?
  a: Na consulta de origem, por exemplo com round em SAQL. O binding passa o valor como está.
snippets:
- title: Uma linha de referência que segue o dashboard
  lang: json
  code: |
    "referenceLines": [
      {
        "color": "#9271E8",
        "value": "{{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}",
        "label": "{{coalesce(cell(Amount_by_Industry_1.selection, 0, \"AccountId.Industry\"), \"All industries\").asString()}} average: {{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}"
      }
    ]
- title: Arredonde na consulta escondida
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate round(avg('Amount'), 0) as 'avg_Amount';
links:
- title: Defina a linha de referência e o rótulo
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
A linha tem um valor e um rótulo, e os dois aceitam binding.

**Ache a linha.** Busque no JSON o texto da sua linha de referência. Se você a adicionou no widget do gráfico, ela aparece uma vez, sob o widget. Se adicionou enquanto montava a consulta, aparece na consulta também. A que está sob o widget é a que os usuários veem.

**Valor.** Pegue `avg_Amount` da consulta escondida com `.result`. Agora a linha se move quando alguém seleciona um estado.

**Rótulo.** Pegue o setor do gráfico em que as pessoas clicam, com `.selection`. Quando nada está selecionado, `coalesce` escreve "All industries".

**Os dois juntos.** O rótulo é texto simples, então comporta dois bindings com uma palavra no meio: o setor, "average" e o valor.

Se o número tiver muitas casas decimais, arredonde na consulta escondida. Nenhum outro widget a usa, então a mudança é segura.

Dois nomes causam a maioria dos erros aqui. O ID da consulta muitas vezes termina em `_1`, que você não digitou. E a medida é `avg_Amount`, não o rótulo que você vê no gráfico.

Se o rótulo sumir depois da mudança, o gráfico pode não ter espaço para ele. Aumente o widget antes de procurar um erro.
