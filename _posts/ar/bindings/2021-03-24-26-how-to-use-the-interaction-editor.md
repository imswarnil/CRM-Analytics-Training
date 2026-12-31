---
title: أنشئ ربطًا في المحرر المتقدم
description: 'دع المحرر المتقدم يكتب الربط: اختر استعلام المصدر والبيانات والتنسيق، وتحقق من النتيجة قبل نسخها إلى المخطط.'
lang: ar
section: bindings
number: 26
slug: how-to-use-the-interaction-editor
nav: محرر الربط
icon: sliders-horizontal
permalink: "/ar/bindings/how-to-use-the-interaction-editor/"
video: "-PB3oVmmQy8"
start: 668.0
end: 999.8
moments:
- at: 668
  label: افتح المحرر المتقدم
- at: 738
  label: ما نريد استبداله
- at: 766
  label: اختر استعلام المصدر
- at: 822
  label: اختر البيانات
- at: 865
  label: column يناسب التجميع
- at: 959
  label: التحديد وasObject
questions:
- q: ماذا يضيف المحرر المتقدم مقارنة بـ JSON اللوحة؟
  a: يعرض فقط العنصر المحدد واستعلامه. ويبني أيضًا الربط من خياراتك ويعرض القيمة التي يُرجعها، فترى الخطأ قبل الحفظ.
- q: لماذا من المفيد النظر إلى النتيجة قبل التبديل إلى التحديد؟
  a: تعرض النتيجة كل القيم التي يستطيع المصدر إعطاءها، فتتحقق من العمود والشكل. ثم تغيّرها إلى التحديد للربط الحقيقي.
snippets:
- title: الربط الذي يكتبه المحرر للمجموعات
  lang: js
  code: '{{column(Static_1.selection, ["group_by"]).asObject()}}

    '
links:
- title: دوال تسلسل البيانات
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-serialization.html
---
لم تعد تحتاج إلى البحث في ملف اللوحة كله. حدد المخطط وافتح **Advanced Editor**. يعرض جزأين صغيرين، العنصر واستعلامه، ويمكنه بناء الربط نيابة عنك.

1. اختر **Create Interaction**.
2. اختر استعلام المصدر. تعرض المعاينة صفوفه، فتتحقق من أنه الصحيح.
3. اختر نوع البيانات: cell أو column أو row. للتجميع خذ column، لأن الخاصية قائمة.
4. اختر الحقل، وهو هنا `group_by`.
5. اضبط المصدر على selection، لأن المستخدم سيضغط.
6. اضبط التنسيق على object.

في كل خطوة ترى الربط والقيمة التي يُرجعها. ابدأ بالنتيجة لترى ما يقدمه الاستعلام، وغيّرها إلى التحديد في النهاية.

المعاينة موجودة للمساعدة لا لاتخاذ القرار. في الفيديو لا تعرض علامات الاقتباس المزدوجة لنص، فقارن الصيغة بالخاصية التي تستبدلها.
