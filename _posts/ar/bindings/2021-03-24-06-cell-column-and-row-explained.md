---
title: cell وcolumn وrow في الربط (bindings)
description: اعرف ما يُرجعه cell وcolumn وrow في ربط CRM Analytics، بجدول فيه ثلاثة صفوف محددة، وأي صفوف وحقول يأخذ كل منها.
lang: ar
section: bindings
number: 6
slug: cell-column-and-row-explained
nav: cell وcolumn وrow
icon: table-properties
permalink: "/ar/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1489.0
end: 1668.1
moments:
- at: 1489
  label: جدول بثلاثة صفوف محددة
- at: 1538
  label: ما يُرجعه cell
- at: 1570
  label: ما يُرجعه column
- at: 1597
  label: ما يُرجعه row
- at: 1648
  label: cell مع asObject
questions:
- q: ماذا يُرجع row(Table_1.selection, [], [])؟
  a: كل الصفوف المحددة بكل أعمدتها، كقائمة من القوائم. قائمة الفهارس الفارغة تعني كل الصفوف.
- q: في cell(Table_1.selection, 0, "AccountId")، ماذا يعني 0؟
  a: الصف المحدد الأول. يبدأ العد من الصفر، فالرقم 2 هو الصف المحدد الثالث.
snippets:
- title: ثلاثة صفوف محددة في Table_1
  lang: js
  code: |
    cell(Table_1.selection, 0, "AccountId")
    // "001A"

    column(Table_1.selection, ["AccountId"])
    // ["001A", "001B", "001C"]

    row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
    // [["001A", "100"], ["001C", "300"]]
links:
- title: دوال اختيار البيانات
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
دالة التحديد تقرر ما تأخذه من الاستعلام. تخيّل جدولًا حُددت فيه ثلاثة صفوف.

- `cell` يُرجع قيمة واحدة. تعطيه رقم صف وحقلًا. يبدأ ترقيم الصفوف من 0.
- `column` يُرجع قيم حقل واحد من كل الصفوف المحددة، كقائمة.
- `row` يُرجع صفوفًا كاملة. يمكنك تحديد أرقام الصفوف والحقول. القائمة الفارغة تعني الكل.

`row` يُرجع قائمة تحوي قوائم، حتى عندما تأخذ حقلًا واحدًا. بعض المواضع في JSON لا تقبل هذا الشكل، فيعرض العنصر خطأ.

في النهاية تضيف دالة تحدد الشكل، مثل `asString()` لخلية أو `asObject()` لقائمة. في الإجابات القديمة قد ترى `cell` مع `asObject()`. وهو يعطي هنا النتيجة نفسها التي يعطيها `cell` مع `asString()`.

طريقة جيدة للتعلم أن تحدد بضعة صفوف في جدول وتقارن ناتج الدوال الثلاث.
