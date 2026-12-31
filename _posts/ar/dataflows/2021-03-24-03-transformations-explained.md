---
title: شرح مبسط لتحويلات تدفق البيانات
description: 'ما تفعله كل عقدة: sfdcDigest وdigest وedgemart وappend وaugment وcompute وflatten وfilter وslice وupdate وregister ومتى تستخدمها.'
lang: ar
section: dataflows
number: 3
slug: transformations-explained
nav: كل التحويلات
icon: shapes
permalink: "/ar/dataflows/transformations-explained/"
video: fiVVRLc58Yw
start: 423.2
end: 704.7
moments:
- at: 423
  label: منشئ مجموعات البيانات
- at: 449
  label: يقرأ sfdcDigest كائن Salesforce
- at: 550
  label: يحمّل Edgemart مجموعة بيانات جاهزة
- at: 570
  label: Append وaugment
- at: 616
  label: طريقتان لحساب حقل
- at: 645
  label: Flatten وfilter وslice وupdate وregister
questions:
- q: ما الفرق بين append وaugment؟
  a: 'يضع append صفوف مصدر تحت صفوف آخر. أما augment فهو بحث (lookup): يبقي صفوف المصدر الأيسر ويضيف أعمدة من الأيمن بمفتاح.'
- q: في augment للفرص مع الحسابات، أيهما المصدر الأيسر؟
  a: الفرص. المصدر الأيسر يحدد الصفوف التي تبقيها، وحقول الحساب تُجلب من الأيمن.
- q: متى تحتاج إلى عقدة edgemart؟
  a: عندما يجب أن يقرأ تدفق البيانات مجموعة بيانات موجودة، مثل التي صُنعت من ملف CSV أو بتدفق آخر.
links:
- title: 'Salesforce Ben: نظرة عامة على تحويلات تدفق البيانات'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
- title: 'Trailhead: ادرس طبقة البيانات'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**قراءة البيانات**
- `sfdcDigest` يقرأ حقولًا من كائن Salesforce.
- `digest` يقرأ كائنًا متزامنًا من اتصال خارجي.
- `edgemart` يحمّل مجموعة بيانات موجودة، مثل رفع CSV.

**الدمج**
- `append` يكدس الصفوف.
- `augment` يجلب أعمدة إضافية بمفتاح. أبقِ السجلات المفصلة على اليسار، فتكون الفرص يسارًا والحسابات يمينًا.

**التغيير**
- `computeExpression` يصنع حقلًا من قيم الصف نفسه.
- `computeRelative` يصنع حقلًا من صفوف أخرى، مثل السابق.
- `dim2mea` يحول بُعدًا إلى مقياس.
- `flatten` يكتب تسلسلًا هرميًا في صف واحد.
- `filter` يبقي بعض الصفوف، و`sliceDataset` يسقط أو يبقي أعمدة، و`update` يستبدل قيمًا ببحث.

**الحفظ**
- `sfdcRegister` يكتب النتيجة كمجموعة بيانات.

منشئ مجموعات البيانات اختصار يكتب عقد digest وaugment وregister نيابة عنك. إذا بنيت يدويًا، فلا تنسَ عقدة register. دونها يُنجز العمل في الذاكرة ثم يضيع.
