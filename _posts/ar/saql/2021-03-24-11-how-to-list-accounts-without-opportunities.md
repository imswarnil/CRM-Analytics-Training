---
title: اسرد الحسابات التي بلا فرص في SAQL
description: صفِّ القائمة المطابقة على is null، وأزل العمود المساعد وتحقق من النتيجة. واليوم يعطي anti join القائمة نفسها بأسطر أقل.
lang: ar
section: saql
number: 11
slug: how-to-list-accounts-without-opportunities
nav: أبقِ الفجوات فقط
icon: filter-x
permalink: "/ar/saql/how-to-list-accounts-without-opportunities/"
video: i0cy9wol9Oo
start: 304.8
end: 528.9
moments:
- at: 304
  label: صفِّ على is null
- at: 335
  label: أو صفِّ على عدد صفري
- at: 364
  label: أزل العمود المساعد
- at: 414
  label: ضعه على اللوحة
- at: 444
  label: قارن مع القائمة الأخرى
questions:
- q: ماذا يفعل anti join في SAQL؟
  a: يُرجع صفوف التيار الأول التي لا مطابق لها في الثاني. أما semi join فعكسه ويُرجع الصفوف التي لها مطابق فقط.
- q: لماذا لا يمكن أن تأتي التصفية على اسم الحساب الفارغ قبل foreach؟
  a: يظهر null بعد مطابقة التيارين وإسقاطهما فقط. قبل ذلك لا يوجد هذا العمود لتصفيته.
- q: كيف تختبر قيمة فارغة في SAQL؟
  a: بـ is null وis not null. المقارنة بـ == لا تعمل، لأن null لا يمكن مقارنته.
snippets:
- title: الطريقة في الفيديو
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = filter q by 'Opp_Account' is null;
    q = foreach q generate 'Name' as 'Name', 'count' as 'count';
- title: 'أقصر اليوم: anti join'
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = join acc by ('Id') anti, opp by ('AccountId');
    q = foreach q generate 'Id' as 'Id', 'Name' as 'Name';
    q = limit q 2000;
links:
- title: 'دليل SAQL: semi وanti join'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-join-semi-anti.html
---
في القائمة المطابقة null لكل حساب دون فرص. سطران ينهيان العمل.

1. **صفِّ** الصفوف الجاهزة بـ `is null`. تبقى الحسابات دون مطابق فقط.
2. **أسقط من جديد** دون العمود المساعد. كان مطلوبًا للاختبار، لكنه فارغ الآن في كل صف.

يمكنك أيضًا عدّ الفرص وإبقاء الصفوف التي عددها صفر. اختر النسخة التي تجدها أسهل قراءة.

ثم تحقق من الجواب. ضع بجانبه مخططًا ثانيًا للحسابات التي لها فرص. يجب ألا يظهر أي اسم في الاثنين. يستغرق هذا دقيقة، ويكشف اسم حقل خاطئًا كان سيضع كل الحسابات في القائمة.

لدى SAQL الآن طريقة أقصر ليست في الفيديو: `join` مع `anti`. تُرجع صفوف التيار الأول التي لا شريك لها في الثاني. استخدمها على معرّف السجل، لأن حسابين قد يشتركان في الاسم.
