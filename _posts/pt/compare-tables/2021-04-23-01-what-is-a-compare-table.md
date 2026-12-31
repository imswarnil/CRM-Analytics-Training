---
title: O que é uma compare table (tabela comparativa)?
description: Uma compare table cria medidas novas no dashboard, como fórmulas no Excel. Mude para ela, clone uma coluna e filtre só uma coluna.
lang: pt
section: compare-tables
number: 1
slug: what-is-a-compare-table
nav: Comece uma tabela
icon: columns-3
permalink: "/pt/compare-tables/what-is-a-compare-table/"
video: N9PnO2TVC1o
start: 4.1
end: 159.6
moments:
- at: 4
  label: Para que serve
- at: 41
  label: 'Exemplo: variação de um mês para outro'
- at: 69
  label: Comece com o valor por mês
- at: 96
  label: Mude para o modo compare table
- at: 121
  label: Clone uma coluna ou filtre só uma
questions:
- q: Quando você usa uma compare table em vez de uma receita?
  a: Use quando o resultado depende do agrupamento ou do que o usuário seleciona, como uma proporção ou uma variação por mês. Valores linha a linha que muitos dashboards precisam ficam na receita.
- q: Como você mostra as vendas deste ano e do ano passado lado a lado?
  a: Em uma compare table, clone a coluna de valor. Depois adicione um filtro de coluna para este ano na primeira e para o ano passado na segunda, e subtraia em uma terceira coluna.
---
Às vezes um dashboard precisa de um número que não está no dataset, e você não pode mudar os dados. Uma **compare table** permite calcular na própria consulta, parecido com uma fórmula em uma planilha.

O exemplo é a variação dos valores fechados de um mês para o outro. Comece pelo básico:

1. Crie uma consulta sobre o dataset.
2. Escolha a soma do valor como medida.
3. Agrupe pela data de fechamento, ano e mês.

O menu normal de medidas oferece só somas, médias e outras funções básicas. Abra o modo de tabela e escolha **Compare Table**. O menu de cada coluna passa a ter mais opções.

Duas delas são as mais importantes. **Clone** copia a coluna, para você mudar a cópia e manter a original. **Add a filter** (adicionar um filtro) limita só aquela coluna, então este ano e o ano passado podem ficar um ao lado do outro na mesma tabela.

Primeiro clone, depois edite o clone. Se você editar a única coluna que tem, perde o número com o qual queria comparar.
