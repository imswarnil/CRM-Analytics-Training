---
title: 'SAQL timeseries: تنبأ بالأشهر الستة القادمة'
description: تنبأ بمقياس من تاريخه. اعرف ماذا تعني length وseasonality وفترة التنبؤ، ولماذا تسبب الفجوات في التواريخ مشكلة.
lang: ar
section: saql
number: 15
slug: how-to-forecast-the-next-six-months
nav: التنبؤ
icon: chart-spline
permalink: "/ar/saql/how-to-forecast-the-next-six-months/"
video: i0cy9wol9Oo
start: 1093.1
end: 1318.2
moments:
- at: 1093
  label: التنبؤ في جدول مقارنة أو SAQL
- at: 1150
  label: ماذا تفعل الدالة
- at: 1178
  label: 'length: كم إلى الأمام'
- at: 1192
  label: 'seasonality: نمط يتكرر'
- at: 1230
  label: فترة التنبؤ
- at: 1267
  label: أخفِ بعض التاريخ
questions:
- q: ماذا تعني seasonality=12 لبيانات شهرية؟
  a: يتكرر النمط كل اثني عشر شهرًا، أي دورة سنوية. مع الأرباع تستخدم 4. والصفر يعني لا موسمية.
- q: ماذا تعطيك فترة تنبؤ 95؟
  a: عمودين إضافيين، حدًا أعلى وحدًا أدنى حول التنبؤ. النطاق العريض يخبرك أن التنبؤ غير مؤكد.
- q: كم من التاريخ يحتاج التنبؤ الموسمي؟
  a: دورتين كاملتين على الأقل. لبيانات شهرية بنمط سنوي، هذا 24 شهرًا.
snippets:
- title: ستة أشهر إلى الأمام بنطاق 95%
  lang: saql
  code: |
    q = load "coffee_store";
    q = group q by ('Date_Year', 'Date_Month');
    q = foreach q generate 'Date_Year', 'Date_Month', sum('Sales') as 'sum_Sales';
    q = fill q by (dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = timeseries q generate 'sum_Sales' as 'f_Sales' with (length=6, predictionInterval=95, dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = foreach q generate 'Date_Year' + "~~~" + 'Date_Month' as 'Date_Year~~~Date_Month', coalesce('sum_Sales', 'f_Sales') as 'Sales', 'f_Sales_low_95' as 'Low', 'f_Sales_high_95' as 'High';
links:
- title: 'دليل SAQL: timeseries'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
تدرس `timeseries` القيم السابقة لمقياس وتكمل الخط. يمكنك إعدادها في compare table، فنادرًا ما تحتاج إلى كتابتها يدويًا. ومع ذلك يفيدك أن تعرف الإعدادات.

- **length**: كم فترة تتنبأ. مع البيانات الشهرية، 6 تعني ستة أشهر.
- **seasonality**: كم فترة يستغرقها تكرار النمط. للبيانات الشهرية بنمط سنوي 12. استخدم 0 لعدم وجود نمط، أو اتركه ودع الدالة تختار.
- **predictionInterval**: 80 أو 95. يضيف حدًا أعلى وحدًا أدنى.

يجب ألا تكون في التواريخ فجوات. إذا كان شهر مفقودًا، أضفه بـ `fill` أولًا.

إذا لم ينتهِ الشهر الحالي، فاضبط `ignoreLast` على true. وإلا بدا نصف الشهر كهبوط مفاجئ.

تستخدم الدالة التاريخ كله. لعرض الأشهر الأخيرة فقط، صفِّ بعد التنبؤ لا قبله.

يحتاج التنبؤ الكامل إلى ترخيص CRM Analytics Growth أو Plus. دونه تحصل على فترة واحدة.
