---
title: 'asEquality: اربط تصفية في استعلام SAQL'
description: 'في استعلام SAQL يكتب asEquality شرط التصفية كله: الحقل والعامل والقيم المحددة. اعرف كيف يتعامل مع قيمة أو عدة أو لا شيء.'
lang: ar
section: bindings
number: 12
slug: how-to-filter-saql-with-asequality
nav: صفِّ استعلام SAQL
icon: funnel
permalink: "/ar/bindings/how-to-filter-saql-with-asequality/"
video: cTMxqvR6Txc
start: 1171.4
end: 1321.6
moments:
- at: 1171
  label: استعلام SAQL يبدو مختلفًا
- at: 1210
  label: كيف يكتب SAQL تصفية
- at: 1238
  label: اسم الحقل ليس في الاستعلام
- at: 1256
  label: asEquality يكتب الشرط
- at: 1288
  label: دوال مشابهة للمجموعات والترتيب
questions:
- q: ماذا يُرجع asEquality لقيمة واحدة ولعدة قيم؟
  a: لقيمة واحدة يكتب field == value. ولقائمة يستخدم العامل in مع كل القيم.
- q: ماذا يفعل asEquality عندما لا يُحدد صف؟
  a: يكتب شرطًا يقبل كل شيء، فلا يُصفى الاستعلام. وإذا حُدد صف وكانت قيمته null، يصفّي على is null.
- q: أي دالة تربط group by في استعلام SAQL؟
  a: asGrouping. تكتب حقلًا واحدًا، أو عدة حقول بين أقواس، بالشكل الذي تحتاجه SAQL.
snippets:
- title: صفِّ حسب كل مرحلة محددة
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{column(Stage_1.selection, ["StageName"]).asEquality("StageName")}};
    q = group q by 'Account.Name';
    q = foreach q generate 'Account.Name' as 'Account.Name', count() as 'count';
- title: ما تصبح عليه التصفية
  lang: saql
  code: 'q = filter q by StageName in ["Prospecting", "Closed Won"];

    '
links:
- title: تفاعلات التصفية
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-equality.html
---
في SAQL عامل التصفية جملة: `filter q by` ثم حقل وعامل وقيم. على الربط كتابة تلك الجملة، فلا يساعد `asObject` هنا.

يفعل `asEquality("StageName")` ذلك نيابة عنك. تعطي اسم الحقل وسيطًا. تضيف الدالة العامل وتضع القيم بالشكل الصحيح. لهذا لا ترى اسم حقل في الاستعلام خارج الربط، ويبدو ذلك غريبًا أول مرة.

ما يكتبه يعتمد على البيانات:

- قيمة واحدة من `cell`: الحقل يساوي القيمة
- قائمة من `column`: الحقل ضمن القائمة
- دون تحديد: شرط يمرر كل الصفوف

لأجزاء SAQL الأخرى دالة من النوع نفسه: `asGrouping` و`asOrder` و`asProjection` و`asRange` و`asDateRange`.

الوسيط هو الحقل في الاستعلام الذي تصفيه. قد يكون له اسم مختلف عن الحقل في استعلام المصدر، فتحقق من الاسمين عند نسخ ربط.
