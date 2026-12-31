---
title: صِل أجزاء التاريخ بين مجموعتي بيانات
description: تعمل تصفية التاريخ على المجموعتين، لكن الضغط على عمود شهر لا يعمل. صِل حقلي السنة والشهر اللذين يرسلهما المخطط فعلًا.
lang: ar
section: bindings
number: 23
slug: how-to-connect-date-parts
nav: صِل أجزاء التاريخ
icon: calendar-range
permalink: "/ar/bindings/how-to-connect-date-parts/"
video: _PUHjhqmH9I
start: 710.1
end: 1015.3
moments:
- at: 710
  label: جهّز أجزاء التاريخ في البيانات
- at: 784
  label: التواريخ المتصلة وتصفية التاريخ
- at: 828
  label: الضغط على شهر لا يفعل شيئًا
- at: 856
  label: الاسم الحقيقي لمجموعة التاريخ
- at: 894
  label: عدّل الوصلة في JSON
- at: 984
  label: اختبر الضغطة
questions:
- q: مجموعتان متصلتان على Close Date، لكن الضغط على عمود شهر لا يصفّي المخطط الآخر. لماذا؟
  a: يرسل المخطط حقل السنة والشهر المدمج، لا التاريخ. ذلك الحقل المدمج يحتاج إلى وصلته الخاصة.
- q: أين يجب أن تحسب فئة تاريخ مثل "هذا الأسبوع" أو "متأخر"؟
  a: في الوصفة أو تدفق البيانات. تصبح حقلًا عاديًا يستطيع الجميع التصفية به، ولا يلزم ربط.
snippets:
- title: وصلة على السنة والشهر
  lang: json
  code: |
    "dataSourceLinks": [
      {
        "label": "Close month",
        "name": "Link_Close_Month",
        "fields": [
          {
            "dataSourceName": "opportunities",
            "dataSourceType": "saql",
            "fieldName": "CloseDate_Year~~~CloseDate_Month"
          },
          {
            "dataSourceName": "opportunity_products",
            "dataSourceType": "saql",
            "fieldName": "Opportunity.CloseDate_Year~~~Opportunity.CloseDate_Month"
          }
        ]
      }
    ]
---
مجموعتان متصلتان على تاريخ الإغلاق. تصفية التاريخ في الأعلى تغيّر المخططين، كما هو متوقع. لكن الضغط على عمود شهر يغيّر مجموعته فقط.

السبب ما يرسله المخطط. المخطط المجمع حسب السنة والشهر لا يرسل تاريخًا. يرسل حقلًا مدمجًا في وسطه ثلاث علامات مد، `CloseDate_Year~~~CloseDate_Month`. وصلتك لا تحويه.

1. انظر إلى استعلام المخطط وانسخ اسم مجموعة التاريخ.
2. افتح JSON واعثر على `dataSourceLinks`.
3. انسخ وصلة التاريخ والصقها كوصلة جديدة.
4. في النسخة، استخدم اسم السنة والشهر لكل مجموعة بيانات.

أبقِ الأصلية أيضًا. لا تزال تصفية التاريخ تحتاجها. يغيّرها الفيديو مباشرة توفيرًا للوقت.

إذا جمّع مخطط حسب ربع السنة، فأنشئ وصلة لاسم الربع. ولمجموعات التاريخ الخاصة بك، أضف حقلًا في الوصفة وصِله.
