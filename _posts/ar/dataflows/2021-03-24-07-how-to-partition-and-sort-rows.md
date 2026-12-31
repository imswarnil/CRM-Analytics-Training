---
title: قسّم الصفوف ورتّبها في computeRelative
description: يعطي computeRelative إجابات خاطئة إن لم تُجمع الصفوف وتُرتب. حمّل مجموعة CSV بـ edgemart، وقسّم حسب الفرصة ورتّب حسب التاريخ.
lang: ar
section: dataflows
number: 7
slug: how-to-partition-and-sort-rows
nav: التقسيم وترتيب الفرز
icon: list-ordered
permalink: "/ar/dataflows/how-to-partition-and-sort-rows/"
video: fiVVRLc58Yw
start: 1309.2
end: 1514.8
moments:
- at: 1309
  label: لماذا يهم ترتيب الصفوف
- at: 1332
  label: أنشئ تدفق بيانات منفصلًا
- at: 1343
  label: حمّل مجموعة CSV بـ edgemart
- at: 1402
  label: اختر التقسيم والترتيب
- at: 1443
  label: انظر النتيجة في جدول بيانات
questions:
- q: ماذا يفعل partition by وorder by في computeRelative؟
  a: يجمع partition by صفوف عنصر واحد معًا، مثل فرصة واحدة. ويرتب order by الصفوف داخل تلك المجموعة، فيصير للسابق والتالي معنى واضح.
- q: ماذا تُرجع previous() للصف الأول في تقسيم؟
  a: لا يوجد صف سابق، فتحصل على null أو القيمة الافتراضية التي ضبطتها. ولا تأخذ صفًا من تقسيم آخر أبدًا.
snippets:
- title: جمّع حسب الفرصة، الأقدم أولًا
  lang: json
  code: |
    {
      "Add_Previous_Values": {
        "action": "computeRelative",
        "parameters": {
          "source": "Load_Snapshots",
          "partitionBy": ["OpportunityId"],
          "orderBy": [
            { "name": "SnapshotDate", "direction": "asc" }
          ],
          "computedFields": [
            {
              "name": "PrevStage",
              "label": "Previous Stage",
              "expression": {
                "sourceField": "Stage",
                "offset": "previous()",
                "default": "N/A"
              }
            }
          ]
        }
      }
    }
---
لا تعني "السابق" شيئًا حتى تكون الصفوف مرتبة. الملف المرفوع مرتب حسب الشهر، فالصف فوق فرصة يخص فرصة أخرى. أصلح ذلك قبل إضافة أي حقل.

1. أنشئ تدفق بيانات جديدًا لهذا التمرين.
2. أضف عقدة edgemart واختر مجموعة CSV. لم تُبنَ في هذا التدفق، فيجب تحميلها.
3. أضف عقدة computeRelative مصدرها تلك العقدة.
4. اضبط **Partition by** على الفرصة.
5. اضبط **Order by** على تاريخ اللقطة، تصاعديًا.

فكّر فيه كترتيب جدول بيانات. تتجمع كل صفوف الفرصة الأولى، الأقدم في الأعلى، ثم كل صفوف الثانية.

الصف الأول في كل مجموعة لا شيء قبله. أعط الحقل قيمة افتراضية مثل "N/A"، فلا يبقى فارغًا.

يستخدم ملفنا اسم الفرصة. في البيانات الحقيقية، استخدم معرّف السجل، لأن صفقتين قد تشتركان في الاسم فتختلطان في مجموعة واحدة.
