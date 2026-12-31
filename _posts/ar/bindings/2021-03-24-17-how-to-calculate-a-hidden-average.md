---
title: 'خط مرجعي ديناميكي: استعلام مخفي للهدف'
description: استبدل هدفًا ثابتًا بـ 5 ملايين بمتوسط حي. أنشئ استعلامًا على لا عنصر، ودوّن معرّفه واسم حقله، واعثر على الهدف في JSON.
lang: ar
section: bindings
number: 17
slug: how-to-calculate-a-hidden-average
nav: استعلام مخفي للهدف
icon: target
permalink: "/ar/bindings/how-to-calculate-a-hidden-average/"
video: gGfPFYeHgh8
start: 1132
end: 1402
moments:
- at: 1132
  label: هدف يتبع التحديد
- at: 1181
  label: أي لوحة تستخدم
- at: 1232
  label: أنشئ استعلام المتوسط
- at: 1271
  label: تحقق من اسم المقياس
- at: 1300
  label: لماذا هو ربط نتيجة
- at: 1312
  label: اعثر على الخط المرجعي في JSON
questions:
- q: استعلام على لا عنصر. هل يمكن لعناصر أخرى استخدامه؟
  a: نعم. يعمل مع اللوحة، ويمكن لربط النتيجة استخدام صفوفه.
- q: كيف تجد الاسم الدقيق لمقياس من أجل ربط؟
  a: افتح عرض SAQL للاستعلام وانظر إلى الاسم المستعار بعد as. متوسط Amount يكون عادة avg_Amount.
snippets:
- title: الاستعلام وراء الهدف
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate avg('Amount') as 'avg_Amount';
    q = limit q 2000;
links:
- title: اضبط الخط المرجعي وتسميته
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
الخط المرجعي بقيمة ثابتة يقول الشيء نفسه لكل صناعة. والخط الأفضل يعرض متوسط ما هو محدد الآن.

تحتاج إلى استعلام يحسبه:

1. أنشئ استعلامًا على المجموعة نفسها التي للمخطط. عندها تبقيه التصفية المتبادلة متوافقًا مع التحديدات.
2. اختر متوسط المبلغ، دون تجميع. يُرجع صفًا واحدًا.
3. افتح عرض SAQL ودوّن اسم المقياس، مثل `avg_Amount`.
4. اترك الاستعلام خارج الصفحة.

لا يستطيع أحد الضغط على استعلام ليس على الصفحة، فيجب أن يستخدم الربط `.result`.

ثم ابحث في JSON عن نص خطك المرجعي. إذا أضفت الخط في عنصر المخطط، يظهر مرة، تحت العنصر. وإذا أضفته أثناء بناء الاستعلام، يظهر في الاستعلام أيضًا. الذي تحت العنصر هو ما يراه المستخدمون.

اليوم يمكنك أيضًا إنشاء خط مرجعي ديناميكي دون كود.
