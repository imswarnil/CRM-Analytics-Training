---
title: Mostre o estágio anterior e a variação de valor
description: 'Crie três campos computeRelative: o estágio anterior, um status de alta ou queda e a variação percentual do valor. Depois registre o dataset e execute.'
lang: pt
section: dataflows
number: 8
slug: how-to-show-the-previous-stage
nav: Estágio anterior
icon: trending-up
permalink: "/pt/dataflows/how-to-show-the-previous-stage/"
video: fiVVRLc58Yw
start: 1514.8
end: 1776.6
moments:
- at: 1514
  label: Estágio anterior a partir de um campo
- at: 1587
  label: Sobe, desce ou igual com SAQL
- at: 1613
  label: Adicione um ícone de seta ao texto
- at: 1662
  label: Variação percentual do valor
- at: 1715
  label: Registre o dataset e execute
questions:
- q: Quando você usa um source field e quando uma expressão SAQL no computeRelative?
  a: Use um source field para copiar um valor de outra linha. Use uma expressão SAQL quando compara ou calcula, por exemplo current(Amount) menos previous(Amount).
- q: Como você escreve a variação percentual em relação à linha anterior?
  a: "(current(Amount) - previous(Amount)) / previous(Amount) * 100. Defina um padrão para a primeira linha, que não tem valor anterior."
snippets:
- title: Status e variação percentual
  lang: json
  code: |
    [
      {
        "name": "ChangeStatus",
        "label": "Change Status",
        "expression": {
          "saqlExpression": "case when current(Amount) > previous(Amount) then \"Up\" when current(Amount) < previous(Amount) then \"Down\" else \"No Change\" end",
          "type": "Text",
          "default": "No Change"
        }
      },
      {
        "name": "AmountChangePct",
        "label": "Amount Change %",
        "expression": {
          "saqlExpression": "(current(Amount) - previous(Amount)) / previous(Amount) * 100",
          "type": "Numeric",
          "scale": 2,
          "default": "0"
        }
      }
    ]
---
Cada campo em um nó computeRelative é de um entre dois tipos.

**Source field** (campo de origem). Você copia um valor como ele é. Para o estágio anterior, escolha o campo de estágio, defina o deslocamento como previous (anterior) e use "N/A" como padrão.

**SAQL expression** (expressão SAQL). Você compara ou calcula. Envolva cada campo em `current()` ou `previous()`.

- O campo de status é um `case`: mais que antes é alta, menos que antes é queda, qualquer outra coisa é sem mudança. Você pode até colar um caractere de seta no texto.
- O campo de porcentagem pega a diferença, divide pelo valor antigo e multiplica por 100. Defina o tipo como Numeric e escolha quantas casas decimais quer.

O primeiro snapshot de cada negócio não tem valor anterior, então defina um padrão. Zero é fácil de usar em gráficos, mas também parece "sem mudança".

Termine com um nó register, depois atualize, execute e confira algumas linhas à mão.
