---
title: 'أصلح أخطاء تصفية الربط: column وrow وasObject'
description: تريد التصفية المدمجة قائمة بسيطة واحدة. اعرف لماذا ينجح column مع asObject، ولماذا يعطي row خطأ، ويُرجع asString لا شيء بصمت.
lang: ar
section: bindings
number: 9
slug: how-to-fix-filter-errors
nav: أخطاء column وrow
icon: triangle-alert
permalink: "/ar/bindings/how-to-fix-filter-errors/"
video: cTMxqvR6Txc
start: 615.9
end: 842.2
moments:
- at: 615
  label: column مع asObject ينجح
- at: 634
  label: ما يتوقعه عامل التصفية
- at: 663
  label: row مع asObject يعطي خطأ
- at: 707
  label: column مع asString لا يجد شيئًا
- at: 796
  label: row مع asString لا يجد شيئًا
questions:
- q: أي ربط تستخدم لتصفية بعدة قيم محددة في استعلام مدمج؟
  a: استخدم column مع asObject. يُرجع قائمة بسيطة، وهو ما يتوقعه العامل in.
- q: لا يعطي ربط خطأ، لكن المخطط فارغ دائمًا. ما الذي قد يكون خطأ؟
  a: الأرجح أن القائمة حُولت إلى نص بـ asString. فيبحث عامل التصفية عن ذلك النص، بأقواسه وعلامات اقتباسه، ولا يجد شيئًا.
- q: ما نوعا أخطاء الربط؟
  a: أخطاء التحقق تأتي من صيغة خاطئة، مثل علامات اقتباس غير مهربة. وأخطاء التنفيذ تظهر أثناء العمل، عندما يكون عمود مفقودًا أو للبيانات شكل خاطئ.
snippets:
- title: الجيد والسيئ لتصفية مدمجة
  lang: js
  code: |
    // works: one list
    column(Table_1.selection, ["OpportunityId"]).asObject()

    // error: a list inside a list
    row(Table_1.selection, [], ["OpportunityId"]).asObject()

    // no error, but no rows: the list became text
    column(Table_1.selection, ["OpportunityId"]).asString()
links:
- title: أخطاء Interaction
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
يأخذ عامل التصفية في الاستعلام المدمج قائمة قيم واحدة. تجرب لوحة التدريب أربع تركيبات عليه.

- **column + asObject** ينجح. ثلاثة صفوف محددة تعطي قائمة بثلاثة معرّفات.
- **row + asObject** يعطي خطأ بمجرد الضغط. النتيجة قائمة داخل قائمة، بقوس زائد.
- **column + asString** لا يعطي خطأ ولا صفوفًا. تصبح القائمة قطعة نص واحدة، بأقواسها وعلامات اقتباسها، ولا سجل له ذلك المعرّف.
- **row + asString** ينتهي بالطريقة نفسها.

الحالات الصامتة تكلف أكبر وقت، لأن اللوحة تبدو سليمة. عندما يكون مخطط فارغًا، افتح Show Details وانظر إلى القيمة في الاستعلام النهائي. إذا رأيت شرطات مائلة عكسية قبل علامات الاقتباس، فقد حُولت قائمة إلى نص.

قاعدة التصفية المدمجة قصيرة: `column` للقيم، و`asObject` للشكل.
