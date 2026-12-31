---
title: 'asDateRange: اربط نطاق تاريخ في SAQL'
description: أعط المستخدمين خيارات تاريخ في زر تبديل ومرر البداية والنهاية إلى استعلام SAQL بـ asDateRange، لنطاقات لا يقدمها عنصر التاريخ.
lang: ar
section: bindings
number: 24
slug: how-to-bind-a-date-range
nav: نطاق التاريخ
icon: calendar-clock
permalink: "/ar/bindings/how-to-bind-a-date-range/"
video: _PUHjhqmH9I
start: 1015.4
end: 1136.5
moments:
- at: 1015
  label: امزج أجزاء التاريخ في تصفية
- at: 1049
  label: اعرض تاريخًا في عنصر نص
- at: 1079
  label: استعلام مخصص بنطاقات تاريخ
- at: 1107
  label: أمثلة أخرى للتعلم منها
questions:
- q: ماذا يحتاج asDateRange كمدخل؟
  a: بداية ونهاية، في قائمة. يمكن أن تكونا تاريخين نسبيين مثل السنة الحالية واليوم الحالي، أو تاريخين ثابتين. إذا كان أحدهما null، يبقى النطاق مفتوحًا من ذلك الطرف.
- q: ماذا يحدث مع asDateRange عندما يكون المدخل null؟
  a: يكتب شرطًا يقبل كل التواريخ، فلا يُصفى الاستعلام.
snippets:
- title: خيارات ببداية ونهاية
  lang: json
  code: |
    "values": [
      { "display": "This year so far", "range": ["current year", "current day"] },
      { "display": "Next 30 days", "range": ["current day", "30 days ahead"] },
      { "display": "Up to today", "range": [null, "current day"] }
    ]
- title: التصفية في استعلام SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{cell(Ranges_1.selection, 0, "range").asDateRange("date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day')")}};
links:
- title: عوامل تصفية نطاق التاريخ
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
---
يغطي عنصر التاريخ معظم الحاجات. أحيانًا يريد المستخدمون بضعة أزرار بنطاقاتك الخاصة، مثل "هذه السنة حتى الآن" و"الثلاثون يومًا القادمة".

ابنِها باستعلام مخصص واستعلام SAQL:

1. في الاستعلام المخصص، أعط كل خيار تسمية وزوج قيم: البداية والنهاية.
2. اعرضه كزر تبديل.
3. في استعلام SAQL، اربط التصفية بـ `asDateRange`. وسيطه التاريخ، مكتوبًا بحقول السنة والشهر واليوم.

يشمل النطاق يومه الأول والأخير. اترك طرفًا فارغًا (`null`) لمعنى "كل شيء حتى اليوم".

تحقق أولًا هل المهمة مكانها البيانات. إذا احتجت الفئات نفسها في عدة لوحات، فأنشئ حقلًا في الوصفة. عندها تكفي تصفية عادية، ولا يوجد ربط لصيانته.

لعرض مجموعة تاريخ في عنصر نص، استخدم `cell` مع اسم الحقل الكامل، بعلامات المد، و`asString`.
