---
title: ابنِ مجموعة بيانات للأنشطة بـ append
description: يحفظ Salesforce الأنشطة في كائنين، Task وEvent. اقرأهما، وأعطهما الحقول نفسها، وألحقهما في مجموعة أنشطة واحدة.
lang: ar
section: dataflows
number: 10
slug: how-to-combine-tasks-and-events
nav: ألحق المهام والأحداث
icon: list-plus
permalink: "/ar/dataflows/how-to-combine-tasks-and-events/"
video: RMf50gmKnng
start: 427.1
end: 578.9
moments:
- at: 427
  label: لماذا تحتاج الأنشطة إلى كائنين
- at: 457
  label: استخدم تطبيق المبيعات كمثال
- at: 484
  label: اعثر على عقد الأحداث
- at: 512
  label: المهام ثم الإلحاق
- at: 546
  label: العقد الخمس التي تحتاجها
questions:
- q: كيف تبني مجموعة واحدة بكل أنشطة Salesforce؟
  a: اقرأ Task وEvent بعقدتي digest، وأضف حقولًا متطابقة لكل منهما، وألحقهما وسجّل النتيجة. أضف حقل نوع لتظل قادرًا على التمييز بينهما.
- q: لمصدرين أعمدة مختلفة. ماذا تفعل قبل إلحاقهما؟
  a: أعط كليهما أسماء حقول وأنواعًا متطابقة، واملأ الناقصة بقيمة ثابتة. في تدفق البيانات يمكنك أيضًا السماح بمخطط غير متطابق (disjoint schema)، فتبقى القيم الناقصة فارغة.
snippets:
- title: ألحق مصدرين
  lang: json
  code: |
    {
      "Append_Activities": {
        "action": "append",
        "parameters": {
          "sources": ["Add_Fields_To_Task", "Add_Fields_To_Event"]
        }
      }
    }
links:
- title: 'Salesforce Ben: نظرة عامة على تحويلات تدفق البيانات'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
"أرني كل الأنشطة" من أكثر الطلبات شيوعًا، ولا يوجد كائن Activity واحد لقراءته. المكالمات والمهام في Task. والاجتماعات في Event. عليك جمعها.

يتطلب ذلك خمس عقد:

1. اقرأ Event.
2. اقرأ Task.
3. أضف حقولًا إلى Event.
4. أضف حقولًا إلى Task.
5. ألحق الاثنين.

الخطوتان 3 و4 هما العمل الحقيقي. يجب أن يكون للطرفين الأعمدة نفسها بالأسماء نفسها. أضف حقلًا يقول "Task" أو "Event"، وإلا فلن تستطيع فصلهما لاحقًا. بعد الإلحاق يمكنك البحث عن المالك، أو دمج النتيجة مع الحسابات والفرص.

لا تحتاج إلى اختراع هذا. أنشئ تطبيق Sales Analytics من قالبه، وافتح تدفق بياناته وابحث عن "event". العقد موجودة بكل حقولها، ويمكنك نسخها من عرض JSON. يستحق ذلك حتى لو لم يستخدم أحد التطبيق نفسه.
