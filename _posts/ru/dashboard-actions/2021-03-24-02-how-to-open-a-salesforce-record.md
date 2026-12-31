---
title: Открытие записи Salesforce с дашборда
description: 'Настройте действие на названии сделки: выберите объект, поле датасета с ID записи и то, можно ли открывать запись или запускать быстрые действия.'
lang: ru
section: dashboard-actions
number: 2
slug: how-to-open-a-salesforce-record
nav: Открыть запись
icon: external-link
permalink: "/ru/dashboard-actions/how-to-open-a-salesforce-record/"
video: vr5qqwdUbac
start: 169.5
end: 283.0
moments:
- at: 169
  label: Выберите поле, на которое нажимают
- at: 183
  label: Выберите объект для открытия
- at: 197
  label: Датасет должен хранить ID записи
- at: 223
  label: Отображаемые поля
- at: 247
  label: Открыть запись или запустить быстрые действия
questions:
- q: Действие ничего не открывает или открывает не ту запись. Что проверить первым?
  a: Проверьте поле с ID записи в настройке действия. Оно должно содержать ID выбранного объекта, например Opportunity ID для Opportunity.
- q: Может ли пользователь изменить запись через действие дашборда, не имея к ней доступа?
  a: Нет. Действие выполняется с собственными правами пользователя в Salesforce. Если он не может открыть или изменить запись в Salesforce, действие этого не меняет.
snippets:
- title: Настройки для названия сделки
  lang: text
  code: |
    Dataset field:              Opportunity Name
    Salesforce object:          Opportunity
    Record ID field:            Opportunity ID
    Display fields:             Opportunity Name
    Open Salesforce record:     on
    Perform Salesforce actions: all actions
---
Цель: каждый, кто видит название сделки, может перейти к этой сделке.

В **Configure Actions** выберите поле Name и заполните панель:

1. **Salesforce object**: тип записи, которую нужно открыть, здесь Opportunity.
2. **Record ID field**: поле датасета с ID этой записи, здесь Opportunity ID.
3. **Display fields**: что показывать, если пользователю нужно выбрать из нескольких записей. Здесь одно название ведёт к одной сделке, поэтому достаточно названия.
4. **Open Salesforce record**: включите.
5. **Perform Salesforce actions**: разрешите все быстрые действия объекта или выберите несколько.

Есть и варианты для записей из нескольких организаций и для своего URL со значениями из строки.

Большинство сбоев связано с ID. Если рецепт убрал Opportunity ID ради экономии места, действию нечего открывать. Оставляйте поле с ID в датасете, даже если ни одна диаграмма его не показывает.
