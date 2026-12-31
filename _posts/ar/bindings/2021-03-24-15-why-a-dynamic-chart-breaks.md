---
title: 'columnMap: لماذا ينكسر مخطط ديناميكي'
description: يتذكر المخطط حقوله في columnMap. امسحها في العنصر وفي الاستعلام قبل ربط التجميع، وإلا يبحث المخطط عن الحقول القديمة.
lang: ar
section: bindings
number: 15
slug: why-a-dynamic-chart-breaks
nav: امسح خريطة الأعمدة
icon: table-2
permalink: "/ar/bindings/why-a-dynamic-chart-breaks/"
video: gGfPFYeHgh8
start: 369.2
end: 562.2
moments:
- at: 369
  label: أي استعلام يحتاج إلى التغيير
- at: 422
  label: خريطة الأعمدة في الاستعلام
- at: 460
  label: اعثر على العنصر الذي يستخدم الاستعلام
- at: 496
  label: خريطة الأعمدة في العنصر
- at: 508
  label: لماذا توجد في مكانين
questions:
- q: ما هي columnMap في JSON اللوحة؟
  a: تخبر المخطط أي حقل يذهب إلى أي جزء، مثل الأعمدة أو المحور أو trellis. يكتبها المصمم نيابة عنك عند بناء المخطط.
- q: هل يمكنك وضع ربط في columnMap؟
  a: لا، الربط غير مدعوم هناك. أزل الخريطة، ليستنتج المخطط أعمدته من نتيجة الاستعلام الجديدة.
snippets:
- title: 'في الفيديو: دون خريطة'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columnMap": null
      }
    }
- title: 'في دليل Salesforce: قائمة columns فارغة'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columns": []
      }
    }
links:
- title: تفاعلات التجميع
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
يحتفظ المخطط بخريطة صغيرة لحقوله: هذا على المحور، وذاك كعمود. اسمها `columnMap`. إذا غيّر ربط التجميع، تظل الخريطة تسمي الحقل القديم، ولا يعمل المخطط.

لا يمكنك ربط الخريطة، فتمسحها، للمخطط الذي سيتغير فقط:

1. افتح JSON واعثر على استعلامك تحت steps.
2. مرر إلى `columnMap` الخاصة به، واطوها، واحذف المحتوى واكتب `null`.
3. ابحث عن معرّف الاستعلام لتجد العنصر الذي يستخدمه.
4. افعل الشيء نفسه هناك.

العنصر هو المكان المهم. للاستعلام نسخة لأن المصمم يستخدمها عندما يسحب أحدهم الاستعلام إلى الصفحة من جديد. امسح الاثنين فلا تعود المشكلة.

يعرض دليل Salesforce طريقة ثانية للعنصر: استبدل `columnMap` بقائمة `columns` فارغة. في الحالتين يعيد المخطط ربط الحقول من تلقاء نفسه.
