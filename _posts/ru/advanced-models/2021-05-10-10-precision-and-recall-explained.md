---
title: 'Accuracy, precision и recall: как выбрать порог'
nav: Precision и recall
description: Оценка становится "да" или "нет" только с порогом. Как с ним меняются accuracy, precision и recall и что подходит вашей бизнес-задаче.
lang: ru
section: advanced-models
number: 10
slug: precision-and-recall-explained
icon: target
permalink: "/ru/advanced-models/precision-and-recall-explained/"
video: 1vYfxiqKStU
start: 122.6
end: 303.3
moments:
- at: 122
  label: Три метрики, на которых сосредоточиться
- at: 156
  label: Порог превращает оценку в "да" или "нет"
- at: 169
  label: Матрица ошибок
- at: 196
  label: 'Precision: не тратьте деньги зря'
- at: 261
  label: 'Recall: не упустите победу'
questions:
- q: Когда precision важнее recall?
  a: Когда ошибочное "да" дорого, например дорогой подарок или визит. Когда хуже упущенное "да", например мошенничество или уходящий клиент, нужен высокий recall.
- q: Что происходит с precision и recall, когда вы повышаете порог?
  a: Recall падает или не меняется, потому что меньше записей помечается как "да". Precision обычно растёт, потому что остаются только самые надёжные.
- q: Почему точность 95% может быть плохим результатом?
  a: Если уходят только 5% клиентов, модель, всегда говорящая "остаётся", точна на 95% и никого не находит. Проверьте recall и precision и на редкой группе.
snippets:
- title: Формулы
  lang: text
  code: |
    TP = predicted yes, was yes    FP = predicted yes, was no
    FN = predicted no,  was yes    TN = predicted no,  was no

    accuracy  = (TP + TN) / (TP + TN + FP + FN)
    precision = TP / (TP + FP)
    recall    = TP / (TP + FN)
    F1        = 2 * precision * recall / (precision + recall)
links:
- title: 'Trailhead: оценка модели'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: 'Einstein Discovery: насколько хороша моя модель на самом деле?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Модель даёт оценку от 0 до 1. Чтобы действовать, нужно "да" или "нет", поэтому вы выбираете порог. Всё выше него - "да".

Затем матрица ошибок (confusion matrix) считает четыре случая: верное "да", верное "нет", ложное "да" и ложное "нет". Из неё получаются три метрики.

- **Accuracy** - доля всех верных ответов. В примере порог 0,56 даёт около 74%.
- **Precision** спрашивает, сколько ваших ответов "да" были верны. Поставьте порог очень высоко, и почти каждый выбор хорош, но вы выбираете всего пять сделок. Это подходит для дорогой кампании.
- **Recall** спрашивает, сколько настоящих побед вы нашли. Поставьте порог низко, и поймаете почти все и всё же отсеете безнадёжные сделки.

Лучшей для всех настройки нет. Команда продаж на комиссии не примет список из пяти сделок. Прежде чем выбирать, спросите, что обходится дороже: ложное "да" или упущенное.

F1, F2 и F0.5 объединяют precision и recall в одно число с разными весами.
