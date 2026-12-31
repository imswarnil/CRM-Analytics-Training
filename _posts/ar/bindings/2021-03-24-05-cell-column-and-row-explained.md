---
title: cell وcolumn وrow في الربط (bindings)
description: اعرف ما يُرجعه cell وcolumn وrow في ربط CRM Analytics، ومتى تستخدم asString أو asObject، ولماذا تكسر قائمة داخل قائمة التصفية.
lang: ar
section: bindings
number: 5
slug: cell-column-and-row-explained
nav: cell وcolumn وrow
icon: table-properties
permalink: "/ar/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1258
end: 1656
moments:
- at: 1258
  label: asString وasObject
- at: 1375
  label: الصف قائمة من القوائم
- at: 1406
  label: طابق الشكل الذي تستبدله
- at: 1489
  label: جدول بثلاثة صفوف محددة
- at: 1528
  label: ما يُرجعه cell
- at: 1567
  label: ما يُرجعه column وrow
questions:
- q: متى تستخدم asObject ومتى asString؟
  a: استخدم asObject حيث يتوقع الاستعلام قائمة أو كائنًا، مثل قيمة تصفية أو مقياس في الصيغة المدمجة. واستخدم asString حيث يتوقع نصًا، مثل لون أو تسمية.
- q: ماذا يُرجع row(Table_1.selection, [], [])؟
  a: كل الصفوف المحددة بكل أعمدتها، كقائمة من القوائم. قائمة الفهارس الفارغة تعني كل الصفوف.
- q: هل تحتاج إلى دالة تسلسل (serialization) في نهاية الربط؟
  a: نعم. دالة التحديد تختار البيانات، والدالة الأخيرة تعطيها الشكل الذي تتوقعه خاصية الاستعلام أو العنصر.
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
خياران يقرران نجاح الربط: ما تأخذه، وأي شكل له.

**ما تأخذه**

- `cell` يُرجع قيمة واحدة.
- `column` يُرجع قيم حقل واحد كقائمة.
- `row` مع عدة صفوف يُرجع قائمة تحوي قوائم.

**أي شكل له**

- `asString()` يحول البيانات إلى نص. استخدمه حيث في الملف نص، مثل لون.
- `asObject()` يمرر البيانات دون تغييرها. استخدمه حيث في الملف قائمة، مثل المجموعات أو قيم التصفية.

لاستعلامات SAQL مجموعتها الخاصة، مثل `asEquality` و`asGrouping` و`asRange` و`asProjection`.

قبل أن تستبدل جزءًا من JSON، انظر إلى ما هو موجود الآن وعُدّ الأقواس المربعة. لقيمة التصفية زوج واحد. إذا أرجع ربطك زوجين، يعرض العنصر خطأ.

طريقة جيدة للتعلم أن تحدد بضعة صفوف في جدول وتقارن ناتج الدوال الثلاث.
