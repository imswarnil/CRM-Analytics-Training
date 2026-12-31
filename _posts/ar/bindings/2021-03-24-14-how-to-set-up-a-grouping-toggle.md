---
title: 'التجميع الديناميكي: أعدّ زر التبديل'
description: 'جهّز مخططًا يغيّر تجميعه: أنشئ استعلام مخطط واستعلامًا مخصصًا بأسماء API للحقول، وأضف زر تبديل واجعل التحديد مطلوبًا.'
lang: ar
section: bindings
number: 14
slug: how-to-set-up-a-grouping-toggle
nav: تبديل للتجميع
icon: toggle-left
permalink: "/ar/bindings/how-to-set-up-a-grouping-toggle/"
video: gGfPFYeHgh8
start: 37.4
end: 369.2
moments:
- at: 37
  label: حالة الاستخدام
- at: 95
  label: ما نريد بناءه
- at: 126
  label: أنشئ استعلام المخطط
- at: 204
  label: أنشئ الاستعلام المخصص
- at: 230
  label: استخدم أسماء API للحقول
- at: 287
  label: انظر إلى الاستعلامين في JSON
- at: 331
  label: اجعل التحديد مطلوبًا
questions:
- q: لماذا يجب أن تكون قيم التجميع الديناميكي أسماء API؟
  a: تحل القيمة محل الحقل في الاستعلام، والاستعلام لا يعرف إلا أسماء API. التسمية لزر التبديل الذي يراه المستخدمون فقط.
- q: لماذا يجب أن يكون زر تبديل التجميع تحديدًا واحدًا (مطلوبًا)؟
  a: المخطط الذي يستخدم الربط يحتاج إلى تجميع دائمًا. لو استطاع المستخدم مسح التبديل، لم يُرجع الربط شيئًا وفشل المخطط.
snippets:
- title: الاستعلام المخصص وراء التبديل
  lang: json
  code: |
    "Group_By_1": {
      "type": "staticflex",
      "label": "Group By",
      "selectMode": "singlerequired",
      "values": [
        { "display": "Type", "value": "AccountId.Type" },
        { "display": "Industry", "value": "AccountId.Industry" }
      ],
      "start": { "display": ["Type"] }
    }
links:
- title: اربط استعلامًا مخصصًا باستعلامات أخرى
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-static-step.html
---
الهدف مخطط واحد وزر تبديل واحد. اختر "Type" فتعرض الأعمدة أنواع الحسابات. واختر "Industry" فيعرض المخطط نفسه الصناعات.

1. أنشئ استعلامًا على مجموعة فيها الحقلان. جمّعه حسب نوع الحساب وأعطه اسمًا واضحًا، لأن الربط سيستخدم معرّفه.
2. أنشئ استعلامًا مخصصًا للخيارات. النص المعروض ما يقرؤه المستخدمون. والقيمة اسم API للحقل، مثل `AccountId.Type`.
3. ضع زر تبديل في اللوحة وصِله بالاستعلام المخصص.
4. اضبط نوع تحديد ذلك الاستعلام على تحديد واحد، مطلوب.
5. احفظ اللوحة قبل أن تلمس JSON.

يجب أن تطابق القيمة اسم API تمامًا، بالأحرف الكبيرة نفسها. خطأ إملائي صغير هنا يبدو لاحقًا كربط معطل.

دوّن معرّف كل استعلام. غالبًا يضيف المصمم رقمًا إلى الاسم الذي تكتبه، مثل `_1`.
