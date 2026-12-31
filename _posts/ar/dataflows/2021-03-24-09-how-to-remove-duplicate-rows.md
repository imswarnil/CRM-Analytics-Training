---
title: أزل الصفوف المكررة في تدفق البيانات
description: أبقِ أحدث صف لكل سجل فقط. رتّب حسب التاريخ تنازليًا، وعلّم أحدث صف بـ computeRelative، ثم استخدم عقدة filter لإسقاط الباقي.
lang: ar
section: dataflows
number: 9
slug: how-to-remove-duplicate-rows
nav: إزالة الصفوف المكررة
icon: copy-x
permalink: "/ar/dataflows/how-to-remove-duplicate-rows/"
video: RMf50gmKnng
start: 11.1
end: 426.4
moments:
- at: 11
  label: 'الهدف: صف لكل فرصة'
- at: 58
  label: أضف عقدة computeRelative ثانية
- at: 86
  label: رتّب تنازليًا ليكون الأحدث أولًا
- at: 177
  label: انظر كيف تعمل العلامة
- at: 254
  label: صفِّ على العلامة
- at: 344
  label: تحقق من المجموعتين
questions:
- q: كيف تبقي أحدث سجل فقط لكل عميل في تدفق بيانات؟
  a: قسّم حسب العميل ورتّب حسب التاريخ تنازليًا في عقدة computeRelative. علّم الصف الذي لا صف قبله، ثم أبقِ الصفوف المعلَّمة فقط بعقدة filter.
- q: كيف تكتب عقدة filter تبقي الصفوف التي حالتها Open؟
  a: Status:EQ:Open، دون علامات اقتباس. المقارنة حساسة لحالة الأحرف. ويمكنك أيضًا تفعيل Use SAQL وكتابة شرط SAQL.
snippets:
- title: 'عقدة filter: أبقِ أحدث صف'
  lang: json
  code: |
    {
      "Keep_Latest": {
        "action": "filter",
        "parameters": {
          "source": "Add_DupFlag",
          "filter": "DupFlag:EQ:N/A"
        }
      }
    }
links:
- title: 'Salesforce Ben: نظرة عامة على تحويلات تدفق البيانات'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
لديك عدة صفوف لكل فرصة وتريد الأحدث فقط. لا توجد دالة "الأخير"، فرتّب بالعكس.

1. أضف عقدة computeRelative من المجموعة المحملة نفسها.
2. قسّم حسب الفرصة، ورتّب حسب تاريخ اللقطة، **تنازليًا**. الآن أحدث صف هو الأول في مجموعته.
3. أضف حقلًا اسمه DupFlag. يأخذ اسم الفرصة من الصف السابق، مع "N/A" قيمة افتراضية.
4. أحدث صف لا شيء قبله، فيحصل على "N/A". وكل صف أقدم يحصل على اسم.
5. أضف عقدة filter بـ `DupFlag:EQ:N/A`.
6. سجّل النتيجة كمجموعة بيانات جديدة.

يمكن لمجموعة محملة واحدة أن تغذي فرعين. لا تحتاج إلى تحميلها مرة أخرى.

للتصفية صيغتها القصيرة دون علامات اقتباس. الأحرف الكبيرة والصغيرة مهمة. إذا كانت النتيجة فارغة، فتحقق من ذلك أولًا.

بعد التشغيل، افتح المجموعتين كجدول. في الأولى كل الأشهر. ويجب أن يكون في الثانية صف لكل فرصة.
