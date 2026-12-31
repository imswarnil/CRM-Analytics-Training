---
title: أضف علامة عدّ لصفوف الحالات في تدفق البيانات
nav: أضف علامة عدّ
description: أعط كل حالة (case) حقلًا قيمته 1. وعندما تُجمع الحالات إلى حسابها، يكون مجموع هذه الآحاد هو عدد الحالات.
lang: ar
section: multi-value-fields
number: 3
slug: how-to-add-a-count-flag
icon: list-plus
permalink: "/ar/multi-value-fields/how-to-add-a-count-flag/"
video: pjW57Q8pi70
start: 278.6
end: 463.5
moments:
- at: 278
  label: 'الهدف: الحالات لكل حساب'
- at: 319
  label: حمّل الحسابات والحالات
- at: 361
  label: أضف compute expression
- at: 402
  label: لماذا القيمة دائمًا 1
- at: 444
  label: المنزلة العشرية والقيمة الافتراضية والحفظ
questions:
- q: كيف تعدّ السجلات الأبناء إذا كان البحث لا يستطيع إلا جمع الأرقام؟
  a: أضف حقلًا رقميًا قيمته 1 لكل صف ابن. جمع الآحاد يعطي عدد الصفوف.
- q: ما الفرق بين computeExpression وcomputeRelative في تدفق البيانات؟
  a: يعمل computeExpression مع حقول صف واحد. أما computeRelative فيمكنه النظر إلى صفوف أخرى في المجموعة نفسها، مثل القيمة السابقة.
snippets:
- title: العلامة كعقدة في تدفق البيانات
  lang: json
  code: |
    "Add_Case_Count": {
      "action": "computeExpression",
      "parameters": {
        "source": "Load_Cases",
        "mergeWithSource": true,
        "computedFields": [
          {
            "name": "CaseCount",
            "label": "Case Count",
            "type": "Numeric",
            "precision": 18,
            "scale": 0,
            "defaultValue": "1",
            "saqlExpression": "1"
          }
        ]
      }
    }
---
الهدف مجموعة بيانات للحسابات يعرف فيها كل حساب عدد حالاته. البحث يستطيع جمع الأرقام لكنه لا يستطيع العدّ، لذا نعطيه أولًا شيئًا يجمعه.

1. أنشئ تدفق بيانات جديدًا.
2. أضف عقدة **edgemart** تحمّل مجموعة بيانات Accounts، وثانية لـ Cases. كلتاهما تأتيان من تطبيق Sales Analytics. ابحث باسم API، الذي قد يختلف عن التسمية.
3. أضف عقدة **computeExpression** مصدرها الحالات.
4. أضف حقلًا رقميًا واحدًا، مثل `CaseCount`، بالتعبير `1`.
5. اضبط المنازل العشرية على 0 والقيمة الافتراضية على 1، ثم احفظ.

الآن يحمل كل صف حالة واحدًا. إذا كان للحساب A1 ثلاث حالات، فستلتقي ثلاثة آحاد عند A1 وتصبح ثلاثة.

في الوصفة يمكنك فعل الشيء نفسه بحقل صيغة، أو تجاوز العلامة واستخدام عقدة **Aggregate** تعدّ الصفوف لكل حساب.
