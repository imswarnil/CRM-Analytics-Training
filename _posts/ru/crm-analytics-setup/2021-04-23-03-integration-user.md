---
title: "Analytics Integration User: зачем он нужен"
description: "CRM Analytics читает данные Salesforce от имени Integration User. Дайте ему доступ на чтение к пользовательским объектам и полям и никогда не удаляйте его."
lang: ru
section: crm-analytics-setup
number: 3
slug: integration-user
icon: plug
permalink: /ru/crm-analytics-setup/integration-user/
video: "0UrasqsdHXU"
start: 124
end: 233
moments:
  - at: 124
    label: "Кто читает ваши данные Salesforce"
  - at: 160
    label: "Дайте доступ к пользовательским полям"
  - at: 190
    label: "Его язык определяет язык значений"
questions:
  - q: "Синхронизация падает, потому что не может прочитать поле. В чём вероятная причина?"
    a: "У Integration User нет доступа на чтение этого поля. Дайте ему доступ на уровне поля и запустите синхронизацию снова."
  - q: "Integration User может читать много записей. Как сохранить конфиденциальность данных?"
    a: "Его доступ определяет только то, что загружается. Ограничьте то, что видит каждый, с помощью доступа к приложению и безопасности на уровне строк в датасете."
---
