---
title: "ما هو Analytics Security User؟"
description: "يشغّل Security User معاينات الوصفات ويقرأ حقول المستخدم لشروط الأمان التي تحدد الصفوف التي يراها كل شخص. لا تحذفه أبدًا."
lang: ar
section: crm-analytics-setup
number: 4
slug: security-user
icon: lock
permalink: /ar/crm-analytics-setup/security-user/
video: "0UrasqsdHXU"
start: 233
end: 312
moments:
  - at: 233
    label: "معاينات الوصفات"
  - at: 265
    label: "شروط الأمان على مستوى الصف"
  - at: 294
    label: "الوصول إلى حقول المستخدم المخصصة"
questions:
  - q: "ما هو شرط الأمان (security predicate)؟"
    a: "عامل تصفية على مجموعة البيانات يحدد الصفوف التي يراها كل مستخدم. مثلًا، 'OwnerId' == \"$User.Id\" يعرض للأشخاص السجلات التي يملكونها فقط."
  - q: "ما الفرق بين Integration User وSecurity User؟"
    a: "يقرأ Integration User بيانات Salesforce ويدخلها إلى CRM Analytics. أما Security User فيقرأ حقول كائن User من أجل شروط الأمان."
---
