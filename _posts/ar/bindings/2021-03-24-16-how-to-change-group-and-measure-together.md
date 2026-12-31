---
title: غيّر التجميع والمقياس بزر تبديل واحد
description: اكتب الربط لمجموعات المخطط، ثم أضف قيمة ثانية إلى الاستعلام المخصص لتغيّر ضغطة واحدة المقياس من العدد إلى المجموع أيضًا.
lang: ar
section: bindings
number: 16
slug: how-to-change-group-and-measure-together
nav: اربط التجميع والمقياس
icon: chart-column
permalink: "/ar/bindings/how-to-change-group-and-measure-together/"
video: gGfPFYeHgh8
start: 562.8
end: 846.2
moments:
- at: 562
  label: اكتب ربط المجموعة
- at: 634
  label: أغلق الأقواس واختبر
- at: 672
  label: أكثر من قيمة لكل خيار
- at: 698
  label: مقياس كقيمة
- at: 754
  label: اربط المقياس
questions:
- q: كيف يغيّر زر تبديل واحد التجميع والمقياس معًا؟
  a: أعط كل خيار في الاستعلام المخصص قيمتين، واحدة بالحقل وواحدة بالمقياس. اربط groups بالأولى وmeasures بالثانية.
- q: كيف تكتب عدد الصفوف في مقياس مدمج؟
  a: كالزوج count ونجمة. والمجموع هو الزوج sum واسم API للحقل.
snippets:
- title: كل خيار يحمل حقلًا ومقياسًا
  lang: json
  code: |
    "values": [
      { "display": "Type", "value": "AccountId.Type", "measure": ["count", "*"] },
      { "display": "Industry", "value": "AccountId.Industry", "measure": ["sum", "Amount"] }
    ]
- title: استعلام المخطط بالربطين
  lang: json
  code: |
    "query": {
      "measures": [
        "{{cell(Group_By_1.selection, 0, \"measure\").asObject()}}"
      ],
      "groups": "{{column(Group_By_1.selection, [\"value\"]).asObject()}}"
    }
links:
- title: تفاعلات المقياس
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
زر التبديل جاهز وخريطة الأعمدة ممسوحة. صِلهما الآن.

**التجميع.** في استعلام المخطط، استبدل محتوى `groups` بربط يأخذ عمود القيمة من الاستعلام المخصص. يُرجع `column` مع `asObject` قائمة، فيحل محل الأقواس المربعة أيضًا.

**المقياس.** يمكن لخيار واحد أن يحمل أكثر من قيمة. أضف مفتاحًا ثانيًا لكل خيار في JSON، مثل `measure`، وخزّن فيه زوج الدالة والحقل. ثم اربط `measures` بذلك المفتاح. الآن يعرض "Type" عدد الصفوف ويعرض "Industry" مجموع المبلغ.

اختبر بعد الربط الأول، قبل كتابة الثاني. إذا أضفت الاثنين معًا وفشل المخطط، فلن تعرف أيهما الخطأ.

داخل JSON، تحتاج كل علامة اقتباس مزدوجة في ربط إلى شرطة مائلة عكسية قبلها. هذا أكثر خطأ سترتكبه. انسخ ربطًا يعمل وغيّر الأسماء.
