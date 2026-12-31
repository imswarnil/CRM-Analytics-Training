---
title: 'computeRelative: قارن صفًا بالصف الأخير'
description: يقرأ computeRelative الصف السابق أو التالي أو الأول في مجموعة. استخدمه لتخزين المرحلة والمبلغ السابقين والتغير بين لقطتين.
lang: ar
section: dataflows
number: 6
slug: how-to-compare-a-row-with-the-last-one
nav: ماذا يفعل computeRelative
icon: arrow-up-down
permalink: "/ar/dataflows/how-to-compare-a-row-with-the-last-one/"
video: fiVVRLc58Yw
start: 1114
end: 1308
moments:
- at: 1114
  label: الصف نفسه أم عبر الصفوف
- at: 1141
  label: الأول والسابق والحالي والتالي
- at: 1170
  label: استخدامات شائعة
- at: 1206
  label: الحقول التي سنبنيها
- at: 1239
  label: ارفع ملف اللقطات
questions:
- q: ما الفرق بين computeExpression وcomputeRelative؟
  a: يستخدم computeExpression حقول الصف نفسه. ويقرأ computeRelative الحقل نفسه في صفوف أخرى من مجموعة مرتبة، مثل السابق أو الأول.
- q: أعط حالة عمل لـ computeRelative.
  a: عرض الصفقات التي تراجعت. بصف واحد لكل صفقة في كل شهر، يمكنه تخزين المرحلة والمبلغ السابقين بجانب الحاليين، فتصفّي على التغير.
links:
- title: 'Salesforce Ben: نظرة عامة على تحويلات تدفق البيانات'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
بعض الأسئلة تحتاج إلى صفين. هل نمت هذه الصفقة منذ الشهر الماضي؟ في أي مرحلة كانت قبل ذلك؟ ترى عقدة computeExpression صفًا واحدًا فقط. أما computeRelative فتنظر إلى الأعلى والأسفل.

لها أربعة مواضع: الصف الحالي، والسابق، والتالي، والأول في المجموعة. لا يوجد "الأخير"، لكن يمكنك الحصول عليه بالترتيب العكسي.

يمكنك فعل أشياء مشابهة في لوحة المعلومات بدوال النافذة. الفرق أن تدفق البيانات يحفظ الجواب كعمود عادي. فيمكنك التصفية والتجميع حسبه.

يستخدم التمرين ملف CSV صغيرًا. يحمل الفرص نفسها محفوظة مرة كل شهر لبضعة أشهر، مع المرحلة والمبلغ في ذلك الوقت. منه سنبني ثلاثة حقول:

1. المرحلة السابقة.
2. هل ارتفع المبلغ أم انخفض أم بقي كما هو.
3. التغير بالنسبة المئوية.

ارفع الملف كمجموعة بيانات أولًا وانتظر حتى تُنشأ.
