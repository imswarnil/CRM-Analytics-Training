---
title: ما هو ملف XMD؟
nav: ماذا يخزّن XMD
description: يحفظ ملف XMD التسميات والألوان وتنسيقات الأرقام والأعمدة الافتراضية لمجموعة بيانات واحدة. تعرّف على كيف تغيّره لوحة Fields في العدسة نيابة عنك.
lang: ar
section: xmd
number: 1
slug: what-is-an-xmd-file
icon: file-json
permalink: "/ar/xmd/what-is-an-xmd-file/"
video: JVyC97f0FKE
start: 3.3
end: 62.1
moments:
- at: 3
  label: ملف XMD واحد لكل مجموعة بيانات
- at: 16
  label: عدّله من لوحة Fields
- at: 28
  label: الإذن الذي تحتاجه
- at: 42
  label: التسميات والألوان والتنسيقات
questions:
- q: هل عليك كتابة JSON لتغيير XMD لمجموعة بيانات؟
  a: نادرًا. لوحة Fields في العدسة تغطي معظم ذلك. تعدّل الملف لما تبقى، مثل إخفاء حقل من قائمة الحقول.
- q: رفعت ملف XMD فيه تسمية جديدة واحدة فقط. ماذا يحدث للإعدادات الأخرى؟
  a: تضيع. الرفع يستبدل كل تخصيصات مجموعة البيانات، لذا نزّل الملف الحالي، وعدّله، ثم ارفع الملف كاملًا.
- q: هل إخفاء حقل في XMD طريقة لحمايته؟
  a: لا. هو يختفي من قائمة الحقول فقط. ولا يزال بإمكان الناس استخدامه في SAQL أو في JSON لوحة المعلومات أو عبر API.
snippets:
- title: تسمية وتنسيق عملة لمقياس واحد
  lang: json
  code: |
    "measures": [
      {
        "field": "Amount",
        "label": "Amount (USD)",
        "format": {
          "customFormat": "[\"$#,###,###.##\",1]"
        },
        "showInExplorer": true
      }
    ]
links:
- title: 'Salesforce Developers: إعداد XMD لمجموعة بيانات'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-edit.html
- title: 'Salesforce Developers: تنسيق الحقول والقيم'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-formatting-dataset-fields-and-values.html
---
XMD تعني البيانات الوصفية الموسّعة (extended metadata). لكل مجموعة بيانات ملف XMD خاص بها، وهو ملف JSON يحدد كيف تظهر حقولها. البيانات نفسها لا تتغير.

وهو يخزّن:

- تسميات الحقول والقيم
- ألوان القيم، مثل الأخضر لقيمة Closed Won
- تنسيقات الأرقام، وكذلك للمقاييس التي تحسبها في استعلام
- الأعمدة الافتراضية لجدول القيم

لا تحتاج إلى فتح الملف لأجل هذا. استكشف مجموعة البيانات في عدسة، وافتح **Fields** وأجرِ التغيير. يكتبه CRM Analytics في XMD. محرر الاستعلام داخل لوحة المعلومات لا يوفر هذا، فاذهب إلى العدسة.

لكل ما عدا ذلك، افتح صفحة تعديل مجموعة البيانات، ونزّل XMD، وغيّره في محرر نصوص ثم ارفعه. تحتاج إلى إذن تعديل تدفقات البيانات أو رفع البيانات الخارجية.

الرفع يستبدل الملف كله. وإذا لم تكن نسختك صالحة، يعود التنسيق إلى الإعدادات الافتراضية. احتفظ بنسخة من آخر ملف سليم.
