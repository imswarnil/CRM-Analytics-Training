---
title: 'JSON لوحة المعلومات: كيف تقرؤه'
description: افتح JSON وراء لوحة معلومات CRM Analytics واعثر على عناصرها واستعلاماتها وعوامل تصفيتها العامة ومصادرها المتصلة، حيث توضع الروابط.
lang: ar
section: bindings
number: 1
slug: how-to-read-dashboard-json
nav: JSON لوحة المعلومات
icon: braces
permalink: "/ar/bindings/how-to-read-dashboard-json/"
video: vVw8j_tw7KQ
start: 14.7
end: 365.7
moments:
- at: 14
  label: افتح JSON لوحة المعلومات
- at: 77
  label: ماذا يحدث عند تحميل اللوحة
- at: 126
  label: استعلامات تذهب إلى المصدر الحي
- at: 230
  label: جولة في ملف لوحة حقيقية
- at: 283
  label: الخطوات والعناصر
- at: 333
  label: كيف يسمي العنصر استعلامه
questions:
- q: أين تبحث في JSON اللوحة عندما يعرض مخطط بيانات خاطئة؟
  a: اعثر على العنصر أولًا واقرأ خاصية step فيه. ثم اعثر على ذلك الاسم تحت steps، الذي يحمل الاستعلام وتصفيته ونوعه.
- q: ما الفرق بين الخطوة (step) والعنصر (widget)؟
  a: الخطوة هي الاستعلام الذي يجلب البيانات. والعنصر ما يراه المستخدم، مثل مخطط أو جدول، وهو يشير إلى خطوة واحدة.
- q: كيف تتعرف على عامل تصفية عام في JSON اللوحة؟
  a: يوجد في قسم filters على مستوى عقدة state، لا داخل استعلام خطوة واحدة.
snippets:
- title: أجزاء ملف لوحة المعلومات
  lang: json
  code: |
    {
      "label": "Sales overview",
      "state": {
        "dataSourceLinks": [],
        "filters": [],
        "steps": {
          "Amount_by_Stage_1": { "type": "aggregateflex" }
        },
        "widgets": {
          "chart_1": {
            "type": "chart",
            "parameters": { "step": "Amount_by_Stage_1" }
          }
        }
      },
      "datasets": []
    }
links:
- title: دليل مطوري JSON للوحات المعلومات
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
---
تُخزن كل لوحة معلومات كملف JSON. في وضع التعديل، اضغط Ctrl+E، أو Cmd+E على Mac، لفتحه. تحتاج إلى صلاحية تعديل اللوحة.

هذه الأجزاء تهم الربط (bindings):

- **steps**: الاستعلامات. تقول الشاشة الآن "query"، لكن الملف لا يزال يقول "step".
- **widgets**: المخططات والجداول وأزرار التبديل والنص، ولكل منها إعداداته.
- **filters**: عوامل التصفية العامة للوحة.
- **dataSourceLinks**: الروابط بين مجموعات البيانات.
- **datasets**: اسم ومعرّف كل مجموعة بيانات مستخدمة.

لا يحمل العنصر بيانات. تعطي خاصية step فيه اسم استعلام، ويقودك ذلك الاسم إلى المكان الصحيح تحت steps. تبدأ معظم التغييرات بهذا البحث الصغير.

قد تأتي التسميات وتنسيقات الأرقام والألوان أيضًا من XMD مجموعة البيانات، فلا تتوقع أن تجد كل شيء في هذا الملف.

احفظ اللوحة قبل تغيير JSON الخاص بها. فاصلة واحدة مفقودة تكفي لكسرها.
