---
title: التغير بين فترة وأخرى (Period over period)
description: 'احسب التغير من شهر إلى شهر في جدول مقارنة: عدّل عمودًا مستنسخًا، واختر دالة Period Over Period، واعرضه كنسبة مئوية.'
lang: ar
section: compare-tables
number: 2
slug: how-to-show-change-between-periods
nav: فترة مقابل فترة
icon: percent
permalink: "/ar/compare-tables/how-to-show-change-between-periods/"
video: N9PnO2TVC1o
start: 159.4
end: 310.2
moments:
- at: 159
  label: عدّل العمود المستنسخ
- at: 171
  label: الصيغ البسيطة تستخدم حروفًا كبيرة
- at: 185
  label: دوال للأرقام والتواريخ والنصوص
- at: 223
  label: دوال النافذة الجاهزة
- at: 249
  label: اختر period over period
- at: 262
  label: أي تنسيق للأرقام يفوز
questions:
- q: ماذا تفعل دالة النافذة (window function) في SAQL؟
  a: تحسب عبر صفوف نتيجة مجمّعة، مثل الإجمالي التراكمي أو الترتيب أو التغير عن الصف السابق. تستخدم عبارة over مع نطاق صفوف وتقسيم وترتيب.
- q: لماذا الصف الأول في عمود period over period فارغ؟
  a: لا يوجد صف سابق للمقارنة معه، فتكون النتيجة null. أخفه، أو استبدله بـ coalesce إذا كان الصفر صحيحًا فعلًا.
- q: غيّرت تنسيق رقم على حقل مجموعة البيانات لكن جدول المقارنة يتجاهله. لماذا؟
  a: التنسيق المضبوط في عمود جدول المقارنة يتغلب على تنسيق حقل مجموعة البيانات. غيّره في العمود نفسه.
snippets:
- title: التغير من شهر إلى شهر في SAQL
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', sum('Amount') as 'A', ((sum('Amount') - sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month'))) / (sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month')))) as 'B';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
    q = limit q 2000;
- title: صيغ أعمدة بسيطة
  lang: text
  code: |
    A/B
    A-B
    (A-B)/B
---
لديك مجموع المبلغ حسب الشهر في العمود A ونسخة في العمود B. حوّل الآن النسخة إلى التغير عن الشهر السابق.

1. افتح قائمة العمود المستنسخ واختر **Edit this Column**.
2. أعطه اسمًا.
3. افتح قائمة f(x) واختر **Period Over Period**.
4. اختر المقياس، وشهرًا بعد شهر، والتغير بالنسبة المئوية.
5. اختر تنسيق النسبة المئوية وطبّق.

تقبل اللوحة نفسها صيغًا بسيطة بحروف الأعمدة، مثل A/B أو A-B. يجب أن تكون الحروف كبيرة. ولديها أيضًا دوال للأرقام والتواريخ والنصوص، وأخرى جاهزة: الإجمالي التراكمي، والترتيب داخل مجموعة، والنسبة من المجموعة، والنافذة المنزلقة.

التنسيق الذي تضبطه هنا يتغلب على التنسيق المحفوظ مع حقل مجموعة البيانات، فغيّره هنا إذا بدا خاطئًا.

لا يعرض الشهر الأول أي قيمة. هذا صحيح، لأنه لا يسبقه شهر.
