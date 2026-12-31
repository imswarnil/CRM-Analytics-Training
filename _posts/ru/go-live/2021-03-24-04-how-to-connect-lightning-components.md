---
title: Связь дашборда с компонентами Lightning
nav: События Lightning
description: С Analytics SDK нажатие на дашборде может обновлять компонент Lightning, а компонент - фильтровать дашборд на той же странице.
lang: ru
section: go-live
number: 4
slug: how-to-connect-lightning-components
icon: plug-zap
permalink: "/ru/go-live/how-to-connect-lightning-components/"
video: "-_XMAbPTbW4"
start: 260.6
end: 338.2
moments:
- at: 260
  label: Для чего нужен SDK
- at: 274
  label: Какие навыки нужны
- at: 286
  label: Нажатие, которое слышат другие
- at: 315
  label: Где почитать подробнее
questions:
- q: Как компонент Lightning может установить фильтр на встроенном дашборде?
  a: Он вызывает событие wave:update с фильтром в виде строки JSON, developer name дашборда и типом "dashboard".
- q: Когда SDK избыточен для встроенного дашборда?
  a: Когда нужно только фильтровать по записи на странице. У компонента дашборда в Lightning App Builder есть для этого настройка фильтра, и код не нужен.
snippets:
- title: Фильтрация встроенного дашборда из компонента Aura
  lang: js
  code: |
    ({
      showWonDeals: function (component) {
        var filter = {
          datasets: {
            opportunities: [
              { fields: ["StageName"], selection: ["Closed Won"] }
            ]
          }
        };
        var evt = $A.get("e.wave:update");
        evt.setParams({
          value: JSON.stringify(filter),
          devName: component.get("v.dashboardName"),
          type: "dashboard"
        });
        evt.fire();
      }
    })
links:
- title: 'Salesforce Developers: пример события update'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
- title: 'Salesforce Developers: пример события selectionChanged'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example2.html
---
Дашборд можно разместить на странице Lightning без кода. Analytics SDK нужен для следующего шага: когда дашборд и другие компоненты страницы должны реагировать друг на друга.

Он работает через события в обе стороны:

- **От дашборда.** Пользователь выбирает столбец. Дашборд отправляет `wave:selectionChanged` с выбранными строками, и ваш компонент может показать соответствующую запись.
- **К дашборду.** Пользователь выбирает значение в вашем компоненте. Тот отправляет `wave:update`, и дашборд фильтрует себя.

Для этого нужна некоторая разработка на Salesforce: компоненты, события и JavaScript. Это хороший навык рядом с построением дашбордов, потому что мало кто знает обе стороны.

Если фильтр ничего не делает, сначала проверьте имена. Событию нужны developer name дашборда и датасета, а не названия, видимые на экране. Неверное имя обычно не даёт видимой ошибки.

Прежде чем писать код, попробуйте настройку фильтра в стандартном компоненте дашборда. Для многих страниц записей её достаточно.
