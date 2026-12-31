---
title: 'Прогноз через API: оценка, причины, улучшения'
nav: Прогноз через API
description: Другая система отправляет значения полей в Salesforce и получает прогноз. Посмотрите запрос и настройки для причин и улучшений.
lang: ru
section: deploy-predictions
number: 18
slug: how-to-get-one-by-api
icon: braces
permalink: "/ru/deploy-predictions/how-to-get-one-by-api/"
video: rrJG90wzjqw
start: 997.8
end: 1100.7
moments:
- at: 997
  label: Третий способ использовать прогноз
- at: 1010
  label: Отправляете поля, получаете ответ
- at: 1023
  label: Чего не возвращает поток данных
- at: 1039
  label: Где найти документацию
- at: 1068
  label: Три способа вместе
questions:
- q: Ваш вызов API возвращает оценку, но без причин. Почему?
  a: 'Начиная с версии API 50.0, по умолчанию возвращается только прогноз. Запросите больше в настройках: maxMiddleValues для главных причин и maxPrescriptions для улучшений.'
- q: Сколько записей Salesforce можно оценить одним запросом API?
  a: До 200 ID записей. Если больше, разбейте на несколько запросов или используйте задание массовой оценки.
snippets:
- title: Запрос к POST /smartdatadiscovery/predict
  lang: json
  code: |
    {
      "predictionDefinition": "YOUR_PREDICTION_ID",
      "type": "RawData",
      "columnNames": ["City", "Month", "Item", "Promotion", "Discount"],
      "rows": [["Boston", "August", "Sunglasses", "None", "0.05"]],
      "settings": { "maxMiddleValues": 3, "maxPrescriptions": 3 }
    }
links:
- title: 'Trailhead: получение прогнозов REST-запросами'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
Тот же прогноз может использовать интернет-магазин или инструмент планирования. Он отправляет в Salesforce запрос с тремя вещами: ID прогноза, имена столбцов и одну или несколько строк значений. В ответе по прогнозу на каждую строку, в том же порядке.

Можно отправить и ID записей Salesforce, если прогноз принадлежит этому объекту. Тогда Salesforce сам читает значения.

API может вернуть оценку, главные причины и предлагаемые улучшения. Последние два нужно запросить в настройках. Поток данных в этом видео даёт только оценку.

Нужна лицензия, включающая Einstein Discovery, и разработчик, который напишет вызов.

Теперь вы знаете все три способа:

- **Страница записи** - для решения об одной записи
- **Датасет** - для списков, дашбордов и тихих проверок
- **API** - для всего вне Salesforce

Все они могут использовать одну модель, поэтому вы обучаете её один раз и выбираете место, удобное пользователю.
