---
title: 'computeExpression: أضف حقلًا في تدفق البيانات'
description: أضف عقدة computeExpression واستخدم عبارة case بـ SAQL لترقيم مراحل المبيعات، فترتبها المخططات بالترتيب الذي يبيع به فريقك.
lang: ar
section: dataflows
number: 4
slug: how-to-add-a-computed-field
nav: أضف حقلًا محسوبًا
icon: calculator
permalink: "/ar/dataflows/how-to-add-a-computed-field/"
video: fiVVRLc58Yw
start: 704.5
end: 894.3
moments:
- at: 704
  label: اختر موضع العقدة
- at: 750
  label: سمِّ العقدة واختر مصدرها
- at: 764
  label: ماذا يعني merge with source
- at: 790
  label: اكتب حقل ترتيب المرحلة
- at: 846
  label: اختبر SAQL قبل لصقها
questions:
- q: ماذا يفعل Merge with source في عقدة computeExpression؟
  a: عند تفعيله يحوي الناتج كل حقول المدخل إضافة إلى الجديدة. وعند إيقافه تنتقل الحقول الجديدة فقط إلى العقدة التالية.
- q: لماذا تضع عبارة case في تدفق البيانات لا في لوحة المعلومات؟
  a: تُحسب مرة واحدة عند تحميل البيانات، وتستخدم كل عدسة ولوحة القاعدة نفسها. في اللوحة كانت ستعمل مع كل استعلام وتُنسخ في أماكن كثيرة.
snippets:
- title: رقّم مراحل المبيعات
  lang: saql
  code: |
    case
      when 'StageName' == "Qualification" then "1. Qualification"
      when 'StageName' == "Needs Analysis" then "2. Needs Analysis"
      when 'StageName' == "Negotiation/Review" then "3. Negotiation"
      when 'StageName' == "Closed Won" then "4. Won"
      when 'StageName' == "Closed Lost" then "5. Lost"
      else "Other"
    end
links:
- title: 'Salesforce Ben: نظرة عامة على تحويلات تدفق البيانات'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
تعمل عقدة computeExpression على صف واحد في كل مرة. هنا تضيف رقمًا إلى كل اسم مرحلة، لأن المخططات ترتب النص أبجديًا لا حسب عملية البيع.

1. اعثر على آخر عقدة قبل عقدة register وتذكّر اسمها. تحتاجه في الخطوة التالية.
2. أضف عقدة compute expression واختر تلك العقدة مصدرًا.
3. أبقِ **Merge with source** مفعّلًا، وإلا تختفي حقولك الأصلية.
4. أضف حقلًا، واضبط نوعه على Text والصق تعبير `case`.
5. احفظ.

ضع العقدة بعد كل augment تستخدم حقوله. حقل من الحساب غير موجود قبل دمج الحساب.

المربع لا يتحقق من SAQL. لا يظهر الخطأ إلا عند تشغيل تدفق البيانات. جرّب التعبير في محرر SAQL في عدسة أولًا، ثم انسخه.

اكتب دائمًا `else`، لتظل المرحلة المضافة السنة القادمة تحصل على قيمة.
