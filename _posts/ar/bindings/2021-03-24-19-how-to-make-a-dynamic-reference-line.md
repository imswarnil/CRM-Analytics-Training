---
title: اربط قيمة الخط المرجعي وتسميته
description: استخدم ربط نتيجة لقيمة الخط المرجعي وربط تحديد بنص افتراضي لتسميته، ثم ادمج الاثنين وقرّب الرقم.
lang: ar
section: bindings
number: 19
slug: how-to-make-a-dynamic-reference-line
nav: اربط القيمة والتسمية
icon: ruler
permalink: "/ar/bindings/how-to-make-a-dynamic-reference-line/"
video: gGfPFYeHgh8
start: 1312.2
end: 1854.0
moments:
- at: 1312
  label: اعثر على الخط المرجعي في JSON
- at: 1403
  label: احصل على مثال للصياغة
- at: 1489
  label: اربط القيمة
- at: 1562
  label: تحقق من المعرّف واسم الحقل
- at: 1611
  label: تسمية من الصناعة المحددة
- at: 1675
  label: نص عند عدم التحديد
- at: 1727
  label: ربطان في تسمية واحدة
- at: 1802
  label: قرّب الرقم
questions:
- q: هل يمكن لخاصية نصية واحدة أن تحوي ربطين؟
  a: نعم. اكتب نصًا عاديًا وضع كل ربط بين قوسين معقوفين مزدوجين. يجمعهما النص النهائي.
- q: أين تقرّب رقمًا يعرضه ربط في نص؟
  a: في استعلام المصدر، مثلًا بـ round في SAQL. يمرر الربط القيمة كما هي.
snippets:
- title: خط مرجعي يتبع اللوحة
  lang: json
  code: |
    "referenceLines": [
      {
        "color": "#9271E8",
        "value": "{{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}",
        "label": "{{coalesce(cell(Amount_by_Industry_1.selection, 0, \"AccountId.Industry\"), \"All industries\").asString()}} average: {{cell(My_Avg_1.result, 0, \"avg_Amount\").asString()}}"
      }
    ]
- title: التقريب في الاستعلام المخفي
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate round(avg('Amount'), 0) as 'avg_Amount';
links:
- title: اضبط الخط المرجعي وتسميته
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
للخط قيمة وتسمية، ويمكن ربط كلتيهما.

**اعثر على الخط.** ابحث في JSON عن نص خطك المرجعي. إذا أضفت الخط في عنصر المخطط، يظهر مرة، تحت العنصر. وإذا أضفته أثناء بناء الاستعلام، يظهر في الاستعلام أيضًا. الذي تحت العنصر هو ما يراه المستخدمون.

**القيمة.** خذ `avg_Amount` من الاستعلام المخفي بـ `.result`. الآن يتحرك الخط عندما يحدد أحد ولاية.

**التسمية.** خذ الصناعة من المخطط الذي يضغط عليه الناس، بـ `.selection`. عندما لا يُحدد شيء، تكتب `coalesce` النص "All industries".

**الاثنان معًا.** التسمية نص عادي، فيمكنها حمل ربطين بينهما كلمة: الصناعة، و"average"، والمبلغ.

إذا كان للرقم كسور كثيرة، قرّبه في الاستعلام المخفي. لا يستخدم أي عنصر آخر ذلك الاستعلام، فالتغيير آمن.

اسمان يسببان معظم الأخطاء هنا. غالبًا ينتهي معرّف الاستعلام بـ `_1`، الذي لم تكتبه. والمقياس هو `avg_Amount`، لا التسمية التي تراها في المخطط.

إذا كانت التسمية مفقودة بعد تغييرك، فقد لا يكون للمخطط مكان لها. كبّر العنصر قبل أن تبحث عن خطأ.
