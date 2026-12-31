---
title: أضف بطاقة Einstein Predictions إلى صفحة سجل
nav: أضف البطاقة إلى صفحة
description: ضع مكوّن Einstein Predictions على صفحة سجل Lightning، واختر التنبؤ الصحيح، واعرضه على مجموعة اختبار صغيرة قبل الجميع.
lang: ar
section: deploy-predictions
number: 10
slug: how-to-add-the-card-to-a-record-page
icon: panel-right
permalink: "/ar/deploy-predictions/how-to-add-the-card-to-a-record-page/"
video: yS1hQtdjGr4
start: 1916.8
end: 2110.5
moments:
- at: 1916
  label: ما سيراه المستخدم النهائي
- at: 1945
  label: افتح سجل Daily Sales
- at: 1972
  label: عدّل الصفحة
- at: 1997
  label: اعثر على المكوّن
- at: 2010
  label: اختر التنبؤ
- at: 2025
  label: تظهر الدرجة فورًا
- at: 2078
  label: اعرضه على بعض المستخدمين أولًا
questions:
- q: تضيف مكوّن Einstein Predictions لكنك لا تجد تنبؤك. ماذا تتحقق منه؟
  a: يجب أن يكون التنبؤ منشورًا على الكائن نفسه الذي للصفحة. التنبؤ المنشور دون كائن لا يظهر هناك. تحقق أيضًا من أنه مفعّل في Model Manager.
- q: كيف تختبر تنبؤًا مع عشرة مستخدمين قبل الإطلاق؟
  a: اضبط ظهور المكوّن على صفحة Lightning، مثلًا بإذن مخصص أو ملف تعريف. يرى الآخرون الصفحة دون البطاقة.
links:
- title: 'Trailhead: تنبأ بالنتائج وحسّنها'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
التنبؤ منشور، لكن المستخدمين لا يرونه بعد. يضيفه مسؤول النظام إلى الصفحة.

1. افتح أي سجل Daily Sales. إذا كانت القائمة فارغة، غيّر العرض من المعروضة مؤخرًا إلى كل السجلات.
2. اضغط أيقونة الترس واختر **Edit Page**.
3. اسحب **Einstein Predictions** إلى الصفحة.
4. في الخصائص على اليمين، اختر التنبؤ. تحقق من الاسم، لأن عدة أسماء قد تتشابه.
5. احفظ، وفعّل الصفحة إذا طلبت Salesforce.

تعرض البطاقة درجة فورًا، مع الأسباب والاقتراحات. تحسبها عند فتح الصفحة. ليس هذا الحقل المخزن نفسه، الذي يُملأ بطريقة أخرى.

لست متأكدًا من جاهزية النموذج؟ استخدم إعدادات ظهور المكوّن واعرضه على قلة من الناس. يسمى هذا غالبًا إطلاقًا خفيًا (dark launch). تجمع الملاحظات وتراقب الدقة، بينما لا يغيّر أحد آخر عمله بسبب رقم لا تثق به بعد.
