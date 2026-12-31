---
title: Renomeie campos do dataset e defina cores em uma lente
nav: Rótulos, cores, colunas
description: Use o painel Fields para renomear campos, escolher colunas padrão e dar cores fixas a valores, para cada gráfico novo começar certo.
lang: pt
section: explore-data
number: 4
slug: how-to-rename-fields-and-set-colors
icon: tags
permalink: "/pt/explore-data/how-to-rename-fields-and-set-colors/"
video: G3NLtd5A1VM
start: 462.8
end: 736.4
moments:
- at: 462
  label: O que o painel Fields muda
- at: 505
  label: As mudanças a fazer
- at: 545
  label: Defina colunas padrão
- at: 587
  label: Renomeie dimensões
- at: 640
  label: Dê a um valor a própria cor
- at: 682
  label: Não renomeie valores aqui
questions:
- q: Como você muda o rótulo de um campo para todos os gráficos novos de uma vez?
  a: Abra o dataset em uma lente, escolha Fields, edite o rótulo e salve. Ele fica guardado no dataset, então gráficos novos e outros criadores também recebem.
- q: Os usuários querem que o valor Customer apareça como Client. Onde você muda?
  a: Na receita, como um campo novo ou alterado. Um rótulo novo no painel Fields muda só a exibição, então filtros e SAQL continuam usando Customer e as pessoas se confundem.
---
Um dataset novo tem rótulos como `AccountId.Name`. O painel **Fields** (campos) em uma lente permite consertar isso para todos, porque as configurações pertencem ao dataset e não ao seu gráfico.

Três mudanças valem a pena logo de início:

1. **Colunas padrão.** Escolha os quatro ou cinco campos que as pessoas querem em uma values table, como conta, oportunidade, proprietário e valor.
2. **Rótulos.** Mude `AccountId.Name` para "Account Name" e `OwnerId.Name` para "Rep Name".
3. **Cores.** Abra uma dimensão, edite os valores e dê a cada um dos importantes uma cor fixa. Assim "Customer" tem o mesmo verde em todos os gráficos.

Você precisa de permissão para editar o dataset.

A mesma tela também permite renomear um valor, por exemplo de Customer para Client. Evite. Os dados mantêm a palavra antiga, então um filtro ou uma consulta continua dizendo Customer enquanto o gráfico diz Client. Mude valores na receita.

Faça tudo isso uma vez, antes do primeiro dashboard. Depois você estaria limpando gráfico por gráfico.
