---
title: Cumulative capture rate, lift и Gini простыми словами
nav: Gini и lift
description: 'Читайте диаграмму capture rate: сколько побед в лучших по оценке сделках, как посчитать lift и что сравнивает коэффициент Джини.'
lang: ru
section: advanced-models
number: 9
slug: gini-and-lift-explained
icon: chart-spline
permalink: "/ru/advanced-models/gini-and-lift-explained/"
video: 1vYfxiqKStU
start: 4.7
end: 122.4
moments:
- at: 4
  label: Откройте метрики модели
- at: 26
  label: Прочитайте диаграмму capture rate
- at: 40
  label: От capture rate к lift
- at: 66
  label: 80% побед из 60% сделок
- at: 92
  label: Коэффициент Джини
questions:
- q: В верхних 10% оценённых лидов 25% всех побед. Каков lift?
  a: 2,5, то есть 25%, делённые на 10%. Лид из этой группы выигрывает в 2,5 раза вероятнее, чем взятый наугад.
- q: Что означает коэффициент Джини 0?
  a: Модель ранжирует записи не лучше случая. Значение 1 - идеальное ранжирование, что на реальных данных обычно значит, что какой-то столбец выдаёт ответ.
snippets:
- title: Lift и capture rate
  lang: text
  code: |
    capture rate = wins in the top group / all wins
    lift         = capture rate / share of records in the group

    Example: 0.25 / 0.10 = 2.5
links:
- title: 'Einstein Discovery: насколько хороша моя модель на самом деле?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: 'Trailhead: оценка модели'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Когда несколько историй имеют смысл, пусть выбирают числа. Откройте меню справа вверху истории и выберите метрики модели.

Первая диаграмма - cumulative capture rate (накопленная доля найденных побед). Представьте все сделки, отсортированные по оценке, лучшие первыми. Диаграмма показывает, какую долю настоящих побед вы нашли после каждого шага.

- Лучшие 10% сделок содержат 25% побед. Разделите 25 на 10 и получите **lift** 2,5.
- Лучшие 60% содержат почти 80% побед.

Вторую строку легко объяснить руководителю продаж: пропустите самые слабые 40% сделок и потеряете около пятой части побед.

**Коэффициент Джини** превращает диаграмму в одно число. Он измеряет, где модель находится между случайным порядком и идеальным. Полезная модель лежит между 0 и 1, чем выше, тем лучше.

Джини судит только порядок записей. Он не говорит, какая оценка должна считаться "да". Для этого нужен порог.
