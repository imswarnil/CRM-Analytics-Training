---
title: "Архитектура CRM Analytics: как движутся данные"
description: "Данные приходят из объектов Salesforce, коннекторов, CSV или API, проходят подготовку и попадают в датасеты и дашборды. Прямые подключения работают без копии."
lang: ru
section: crm-analytics-basics
number: 3
slug: crm-analytics-architecture
icon: network
permalink: /ru/crm-analytics-basics/crm-analytics-architecture/
video: "aPwndqsmaGk"
start: 515
end: 662
moments:
  - at: 515
    label: "Способы загрузки данных"
  - at: 581
    label: "Прямые и исходящие подключения"
  - at: 628
    label: "Почему это не замедляет вашу организацию"
questions:
  - q: "Как данные попадают в CRM Analytics?"
    a: "Через локальное подключение Salesforce, коннекторы к другим облакам, загрузку CSV или External Data API, которым могут пользоваться и ETL-инструменты."
  - q: "Что такое live-датасет?"
    a: "Live-датасет обращается к внешнему источнику, например Snowflake, напрямую, без копирования строк. Используйте его, когда данных слишком много для копирования или они всегда должны быть актуальными."
---
