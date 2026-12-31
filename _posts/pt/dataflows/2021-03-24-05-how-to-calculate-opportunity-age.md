---
title: Como calcular a idade da oportunidade em um dataflow
description: Calcule há quantos dias um negócio está aberto com daysBetween, adicione a data da última execução, conecte o nó novo e rode o dataflow sem erros.
lang: pt
section: dataflows
number: 5
slug: how-to-calculate-opportunity-age
nav: Idade da oportunidade
icon: calendar-clock
permalink: "/pt/dataflows/how-to-calculate-opportunity-age/"
video: fiVVRLc58Yw
start: 894.1
end: 1112.4
moments:
- at: 894
  label: Crie um campo numérico de idade
- at: 918
  label: Como o daysBetween lê datas
- at: 976
  label: Precisão, escala e valor padrão
- at: 1010
  label: Adicione a data da execução
- at: 1058
  label: Conecte o nó novo e execute
questions:
- q: Como você calcula a idade de uma oportunidade aberta em SAQL?
  a: Use daysBetween com a data de criação e now(). Converta a data de criação antes, por exemplo toDate(CreatedDate_sec_epoch).
- q: O que são precisão e escala em um campo numérico?
  a: Precisão é o número total de dígitos que o campo pode ter. Escala é quantos deles vêm depois da vírgula decimal.
- q: Um dataflow falha em um campo de data novo. O que você confere primeiro?
  a: O formato de data. Ele precisa bater com o jeito que o valor está escrito, incluindo a parte da hora, se houver.
snippets:
- title: Dias em aberto, para negócios abertos e fechados
  lang: saql
  code: |
    case
      when 'StageName' == "Closed Won" || 'StageName' == "Closed Lost"
        then daysBetween(toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch))
      else daysBetween(toDate(CreatedDate_sec_epoch), now())
    end
links:
- title: 'Salesforce Ben: visão geral das transformações de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Para um negócio fechado, conte da data de criação até a data de fechamento. Para um aberto, conte da data de criação até hoje.

Há dois jeitos de dar uma data ao `daysBetween`. Você pode usar o campo que termina em `_sec_epoch`, que é a data como número. Ou pode converter o texto você mesmo, e então o formato precisa bater exatamente. A data de criação tem hora. A de fechamento não.

Defina o tipo como Numeric, com escala 0, porque você quer dias inteiros, e padrão 0.

O terceiro campo guarda a hora da execução. Coloque em um dashboard para mostrar a idade dos dados. Um campo de data precisa de um formato, e o editor não o confere.

Agora conecte o nó. Abra o nó register e mude a origem, ou arraste a seta, mas com cuidado, porque o botão de apagar fica perto. Atualize o dataflow e execute depois de cada mudança pequena.
