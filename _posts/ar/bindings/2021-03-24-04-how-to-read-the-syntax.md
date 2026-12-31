---
title: 'صيغة الربط (binding): كيف تقرؤها'
description: 'اقرأ ربط CRM Analytics من الداخل إلى الخارج: استعلام المصدر، والتحديد أو النتيجة، والصف، والعمود، والقيمة الافتراضية وتنسيق الناتج.'
lang: ar
section: bindings
number: 4
slug: how-to-read-the-syntax
nav: اقرأ الربط
icon: scan-eye
permalink: "/ar/bindings/how-to-read-the-syntax/"
video: vVw8j_tw7KQ
start: 989.7
end: 1258.2
moments:
- at: 989
  label: تتبع القيمة وتنسيقها
- at: 1039
  label: قوسان معقوفان يميزان الربط
- at: 1059
  label: cell أو column أو row
- at: 1128
  label: التحديد أو النتيجة
- at: 1194
  label: قيمة افتراضية للتحديد الفارغ
- at: 1218
  label: أو اجعل التحديد مطلوبًا
questions:
- q: ما الفرق بين ربط التحديد (selection binding) وربط النتيجة (result binding)؟
  a: يستخدم ربط التحديد ما ضغط عليه المستخدم في استعلام. ويستخدم ربط النتيجة الصفوف التي أرجعها الاستعلام، فلا يحتاج إلى ضغطة.
- q: ماذا تعني 0 في cell(Stage_1.selection, 0, "StageName")؟
  a: هي فهرس الصف، والعدّ يبدأ من الصفر. تأخذ أول صف محدد.
- q: كيف تمنع ربطًا من الفشل عندما لا يُحدد شيء؟
  a: أعطه قيمة افتراضية بـ coalesce، أو اضبط استعلام المصدر على تحديد واحد (مطلوب) ليكون هناك دائمًا قيمة.
snippets:
- title: قيمة واحدة، مع قيمة افتراضية
  lang: js
  code: '{{coalesce(cell(Stage_1.selection, 0, "StageName"), "All stages").asString()}}

    '
- title: المكان نفسه، تحديد أو نتيجة
  lang: text
  code: |
    Stage_1.selection   what the user clicked
    Stage_1.result      every row the query returned
links:
- title: صيغة Interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-syntax-wave-designer.html
---
يقع الربط بين زوجين من الأقواس المعقوفة. يبدو صعبًا حتى تقرأه من الداخل إلى الخارج.

1. **أي استعلام؟** الاسم الأول هو معرّف استعلام المصدر، لا تسميته.
2. **تحديد أم نتيجة؟** مع `.selection` ينتظر ضغطة. ومع `.result` يأخذ ما يُرجعه الاستعلام، حتى لو لم يكن ذلك الاستعلام على أي عنصر.
3. **كم؟** `cell` يعطي قيمة واحدة، و`column` يعطي قيم حقل، و`row` يعطي صفوفًا كاملة.
4. **أيها؟** الرقم هو الصف، محسوبًا من الصفر. ثم يأتي اسم الحقل.
5. **وماذا لو كان فارغًا؟** `coalesce` يعطي قيمة تُستخدم بدلًا منه.
6. **بأي شكل؟** الجزء الأخير، مثل `asString()`، يشكّل الناتج للمكان الذي يقع فيه.

معظم الأخطاء في النقطتين 1 و6: تسمية مستخدمة بدل المعرّف، أو الشكل الخاطئ.

لتجنب القيم الفارغة دون كود إضافي، اجعل استعلام المصدر تحديدًا واحدًا مطلوبًا.
