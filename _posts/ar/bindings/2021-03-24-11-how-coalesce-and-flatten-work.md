---
title: coalesce وflatten في الربط (bindings)
description: استخدم coalesce للرجوع إلى نتيجة استعلام عند عدم التحديد، وflatten لتحويل قائمة القوائم من row إلى قائمة بسيطة للتصفية.
lang: ar
section: bindings
number: 11
slug: how-coalesce-and-flatten-work
nav: coalesce وflatten
icon: combine
permalink: "/ar/bindings/how-coalesce-and-flatten-work/"
video: cTMxqvR6Txc
start: 1028.7
end: 1170.7
moments:
- at: 1028
  label: coalesce مع نتيجة كبديل
- at: 1077
  label: كيف يُستبدل الجزء الفارغ
- at: 1096
  label: flatten وrow معًا
- at: 1133
  label: النتيجة نفسها بـ column
questions:
- q: هل يمكن لـ coalesce استخدام نتيجة استعلام قيمةً افتراضية؟
  a: نعم. ضع التحديد أولًا وقيمة من .result ثانيًا. عندها تعرض اللوحة سجلًا منطقيًا قبل أن يضغط أحد.
- q: ماذا يحدث إذا استخدمت flatten على قائمة بسيطة؟
  a: تحصل على خطأ. لا تقبل الدالة إلا قائمة من القوائم.
snippets:
- title: التحديد، وإلا أول صف من النتيجة
  lang: js
  code: |
    {{coalesce(
      cell(Accounts_1.selection, 0, "AccountId"),
      cell(Accounts_1.result, 0, "AccountId")
    ).asString()}}
- title: أزل مستوى واحدًا من الأقواس
  lang: js
  code: |
    flatten([["001A"], ["001B"]])
    // ["001A", "001B"]
links:
- title: دوال معالجة البيانات
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
دالتان مساعدتان تصلحان القيم قبل وصولها إلى الاستعلام.

تُرجع **coalesce** أول قيمة غير فارغة. ولا يشترط أن تكون قيمتها الثانية نصًا ثابتًا. في المثال تأتي من الاستعلام نفسه، لكن من `.result` بدل `.selection`. قبل الضغط يعرض المخطط الصف الثالث من الجدول. وبعده يعرض الصف الذي اختاره المستخدم. يمكنك استخدام الفكرة نفسها لعرض أكبر حساب عند فتح الصفحة.

تزيل **flatten** مستوى واحدًا من الأقواس. يُرجع `row` قائمة من القوائم، لا يقبلها عامل تصفية. بعد `flatten` تصير قائمة بسيطة وتعمل التصفية.

لحقل واحد، يعطي `column` تلك القائمة البسيطة مباشرة وهو أسهل قراءة. أبقِ `flatten` للحالة التي تحتاج فيها فعلًا إلى قيم من عدة صفوف وأعمدة في قائمة واحدة.

الترتيب مهم: اختر البيانات، وأصلحها، ثم نسّقها بـ `asObject` أو `asString`.
