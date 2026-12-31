---
title: اعرض مجموعتي بيانات على مخطط واحد بـ cogroup
description: ضع المبلغ من الفرص وعدد الحالات على مخطط واحد. حمّل المجموعتين وطابقهما حسب السنة والشهر بـ cogroup.
lang: ar
section: saql
number: 8
slug: how-to-show-two-datasets-on-one-chart
nav: مجموعتان ومخطط واحد
icon: blend
permalink: "/ar/saql/how-to-show-two-datasets-on-one-chart/"
video: jBpda8PQX58
start: 1430.4
end: 1732.0
moments:
- at: 1430
  label: لماذا يحتاج استعلام واحد إلى مجموعتين
- at: 1480
  label: ماذا تفعل cogroup
- at: 1537
  label: المجموعتان على اللوحة
- at: 1578
  label: الفرص حسب شهر الإغلاق
- at: 1628
  label: الحالات حسب شهر الإغلاق
- at: 1669
  label: استبدل النص بالاستعلام الجديد
questions:
- q: ماذا تفعل cogroup في SAQL؟
  a: تجمع تيارين أو أكثر حسب حقل مشترك ثم تطابق المجموعات. يمكنك استخدام المقاييس منها كلها في نتيجة واحدة.
- q: كيف تختلف cogroup عن دمج قاعدة بيانات (join)؟
  a: يطابق join صفًا بصف. أما cogroup فتجمّع كل تيار أولًا ثم تطابق المجموعات، فلا يمكنك إسقاط إلا الحقول التي جمّعت حسبها، مع المجاميع.
- q: هل يجب أن يكون للحقول في cogroup الاسم نفسه؟
  a: لا. تحتاج إلى نوع البيانات نفسه وعدد الحقول نفسه، لكن يمكن أن تختلف الأسماء.
snippets:
- title: المبلغ والحالات حسب الشهر
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') left, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate opps.'CloseDate_Year' as 'Year', opps.'CloseDate_Month' as 'Month', sum(opps.'Amount') as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
    q = limit q 2000;
links:
- title: 'دليل SAQL: cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
يمكن لمخططين على لوحة واحدة استخدام مجموعتين دون أي كود. أما مخطط واحد بمقاييس من الاثنتين فيحتاج إلى SAQL.

يعرض المثال مجموع مبالغ الفرص وعدد الحالات لكل شهر.

1. أنشئ استعلامًا على الفرص، مجمعًا حسب تاريخ الإغلاق، السنة والشهر.
2. أنشئ استعلامًا على الحالات، مجمعًا بالطريقة نفسها. يجب أن تكون المجموعتان على اللوحة قبل أن يستخدمهما استعلام معًا.
3. افتح SAQL لأحد الاستعلامين واستبدل النص بالنسخة المدمجة.
4. شغّله واختر مخططًا مركبًا (combo).

تجمّع `cogroup` كل مجموعة أولًا ثم تطابق المجموعات. يمكنك عرض الحقول التي جمّعت حسبها وأي مجموع أو عدد. الحقل غير الموجود في التجميع لم يعد متاحًا.

تحقق من الأسماء. التاريخ في الفرص `CloseDate`، وفي الحالات `ClosedDate`. حرف واحد يقرر هل يعمل الاستعلام. واسم المجموعة في `load` هو اسم API، لا التسمية.
