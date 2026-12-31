---
title: امزج السنوات والأيام في تصفية تاريخ
description: تستخدم تصفية التاريخ النسبية وحدة واحدة للطرفين. عدّلها في JSON اللوحة لتمتد من بداية سنة إلى عدد أيام من اليوم.
lang: ar
section: saql
number: 7
slug: how-to-mix-years-and-days-in-a-filter
nav: امزج وحدات التاريخ
icon: calendar-cog
permalink: "/ar/saql/how-to-mix-years-and-days-in-a-filter/"
video: jBpda8PQX58
start: 1270.0
end: 1430.6
moments:
- at: 1270
  label: ما تقدمه تصفية التاريخ
- at: 1310
  label: نطاق لا تستطيع صنعه
- at: 1340
  label: أنشئ تصفية مشابهة
- at: 1356
  label: غيّر الأرقام في JSON
- at: 1398
  label: اختبر بتواريخك
questions:
- q: في تصفية تاريخ نسبية، ماذا تعني ["year", 0] و["day", -30]؟
  a: الأولى العام الحالي والثانية اليوم قبل 30 يومًا. الصفر الفترة الحالية، وعلامة الناقص ترجع إلى الوراء والزائد تتقدم.
- q: هل تعديل JSON هو الطريقة الوحيدة لمزج وحدات التاريخ؟
  a: لا. في SAQL يمكنك كتابة نطاق من "current year" إلى "30 days ago". أما تغيير JSON فيبقي الاستعلام بالصيغة المدمجة.
snippets:
- title: الزوجان في تصفية JSON
  lang: text
  code: |
    ["year", 0], ["day", 0]      start of this year until today
    ["year", 0], ["day", -30]    start of this year until 30 days ago
    ["quarter", -1], ["day", 0]  start of last quarter until today
- title: النطاق نفسه في SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."30 days ago"];
links:
- title: 'دليل SAQL: التصفية حسب الوقت'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
مع التواريخ النسبية في نافذة التصفية، يستخدم الطرفان عادة الوحدة نفسها: سنة إلى سنة، وربع إلى ربع. الاستثناء الوحيد نطاق ينتهي اليوم. لا يمكنك اختيار "من بداية هذا العام حتى ما قبل 30 يومًا".

لا يزال يمكنك الحصول عليه دون إعادة كتابة الاستعلام:

1. أنشئ استعلامًا واختر أقرب تصفية، وهي العام الحالي حتى اليوم.
2. أعط الاستعلام اسمًا تستطيع العثور عليه من جديد.
3. افتح JSON اللوحة وابحث عن الاسم.
4. في التصفية ترى زوجين، لكل منهما وحدة ورقم. الصفر يعني الحالي.
5. غيّر الرقم الثاني إلى -30، أو غيّر الوحدة إلى ربع أو شهر.
6. اختر Done وتحقق من المخطط.

المخطط الفارغ لا يعني دائمًا خطأ. قد تكون البيانات في بيئة تدريب قديمة، فلا يقع أي سجل في النطاق. جرّب نطاقًا أوسع قبل أن تبحث عن خطأ.
