---
title: Узел filter или фильтр на sfdcDigest?
description: Фильтр на узле sfdcDigest может убрать строки и из других датасетов. Когда нужен узел filter, а когда стоит фильтровать объект-источник.
lang: ru
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Узел filter или digest
icon: funnel
permalink: "/ru/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1348.6
end: 1480.3
moments:
- at: 1348
  label: Добавьте узел filter
- at: 1410
  label: Риск фильтра на digest
- at: 1473
  label: Намеренный фильтр у источника
questions:
- q: На каких уровнях можно фильтровать данные Salesforce до попадания в датасет?
  a: На connected object, что убирает строки для всех, кто его использует, или в узле filter, что действует только на эту ветку потока.
- q: Почему фильтр на узле sfdcDigest может стать сюрпризом для другой команды?
  a: При синхронизации данных один синхронизированный объект может питать многие потоки. Фильтр там может убрать строки, нужные другому датасету.
snippets:
- title: Узел filter на SAQL
  lang: json
  code: |
    {
      "Keep_Open_Stages": {
        "action": "filter",
        "parameters": {
          "source": "Extract_Opportunity",
          "saqlFilter": "StageName in [\"Qualification\", \"Needs Analysis\"]"
        }
      }
    }
links:
- title: 'Trailhead: извлечение данных Salesforce в CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
У узла sfdcDigest есть поле для условий фильтра. Будьте с ним осторожны. При синхронизации данных один синхронизированный объект могут использовать многие потоки. Если для своего датасета вы ограничите сделки этим годом, другая команда, которой нужны все годы, может потерять строки и не понять почему.

Простое правило:

- Чтобы отфильтровать **один датасет**, добавьте узел filter после digest.
- Чтобы не пускать строки **ни в один датасет**, фильтруйте connected object в настройках синхронизации. Делайте это намеренно и предупредите остальных.
