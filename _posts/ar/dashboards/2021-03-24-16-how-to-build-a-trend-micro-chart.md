---
title: ابنِ مخطط اتجاه مصغرًا مع خط تنبئي
nav: اتجاه مع إسقاط
description: اصنع خطًا زمنيًا صغيرًا للصفقات الرابحة حسب الشهر، وجرّده إلى الخط، واستخدم الخط التنبئي لفصل النتائج السابقة عن تواريخ المستقبل.
lang: ar
section: dashboards
number: 16
slug: how-to-build-a-trend-micro-chart
icon: chart-spline
permalink: "/ar/dashboards/how-to-build-a-trend-micro-chart/"
video: 947dd51bXE4
start: 898.3
end: 1123.9
moments:
- at: 898
  label: مخططات صغيرة في الأعلى
- at: 924
  label: زر Shift يزيح العناصر الأخرى
- at: 949
  label: جمّع حسب السنة والشهر
- at: 974
  label: أبقِ الفرص الرابحة فقط
- at: 989
  label: اختر مخطط الخط الزمني
- at: 1018
  label: أزل المحاور والعناوين
- at: 1042
  label: أضف الخط التنبئي
questions:
- q: هل يحسب الخط التنبئي في الخط الزمني توقعًا؟
  a: لا. يحدد فقط التاريخ الذي تُرسم القيم بعده كمستقبل. لحساب توقع، استخدم عبارة timeseries في SAQL.
- q: ما مكان المخطط المصغر؟
  a: مقياس واحد واتجاهه. اترك المحاور ومفاتيح المخطط وخطوط الشبكة، واربط بلوحة فيها التفاصيل.
snippets:
- title: الفرص الرابحة حسب الشهر
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'IsWon' == "true";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', count() as 'count';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
links:
- title: 'Salesforce Developers: timeseries في SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
المخطط المصغر صورة صغيرة للاتجاه.

1. اسحب مخططًا إلى أعلى الصفحة. إذا كانت المساحة مشغولة، فاضغط **Shift** أثناء السحب فتتنحى العناصر الأخرى.
2. عُدّ الصفوف وجمّعها حسب تاريخ الإغلاق، بالسنة والشهر.
3. صفِّ على الفرص الرابحة.
4. اختر مخطط الخط الزمني. يعامل التجميع كتواريخ حقيقية، فتظهر الأشهر بشكل صحيح.
5. اضغط Done. ثم أزل عناوين المحاور وكل ما على المحور y.

**الخط التنبئي** في إعدادات المحور x. يأخذ تاريخًا، اليوم افتراضيًا، ويرسم القيم بعده بطريقة مختلفة. لا يُحسب هنا شيء. يبين المخطط فقط أن النقاط اللاحقة ليست نهائية بعد، مثل صفقات بتاريخ إغلاق في المستقبل.

إذا فعّلته ولم ترَ تغييرًا، فالتاريخ خارج بياناتك. في الفيديو البيانات قديمة، فنُقل التاريخ إلى الوراء.
