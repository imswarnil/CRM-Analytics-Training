---
title: أضف عدد الحالات إلى كل حساب
nav: الحالات لكل حساب
description: ادمج الحالات مع الحسابات بـ Look Up Multiple Values، وسجّل مجموعة البيانات وتحقق من النتيجة. الحسابات على اليسار والحالات على اليمين.
lang: ar
section: multi-value-fields
number: 4
slug: how-to-count-cases-per-account
icon: sigma
permalink: "/ar/multi-value-fields/how-to-count-cases-per-account/"
video: pjW57Q8pi70
start: 463.5
end: 716.2
moments:
- at: 463
  label: الحسابات يسارًا والحالات يمينًا
- at: 505
  label: اضبط المفتاحين
- at: 560
  label: اختر Look Up Multiple Values
- at: 573
  label: سجّل وشغّل
- at: 633
  label: لا تجمّع حسب النص المجمَّع
- at: 675
  label: تحقق من الأرقام
questions:
- q: استخدمت بحثًا أحادي القيمة من الحسابات إلى الحالات. ماذا سيعرض عدد الحالات؟
  a: 1 على الأكثر لكل حساب، لأنه لا يؤخذ إلا حالة مطابقة واحدة. العملية متعددة القيم هي التي تجمعها كلها.
- q: حساب ليس له حالات. ماذا تحصل بعد البحث، وماذا تفعل حيال ذلك؟
  a: الحقل فارغ، لا 0. استبدل القيمة الفارغة بـ 0 في خطوة لاحقة إذا أردت عرضه أو الحساب به.
snippets:
- title: البحث متعدد القيم كعقدة في تدفق البيانات
  lang: json
  code: |
    "Add_Cases_To_Accounts": {
      "action": "augment",
      "parameters": {
        "operation": "LookupMultiValue",
        "left": "Load_Accounts",
        "left_key": ["Id"],
        "relationship": "Cases",
        "right": "Add_Case_Count",
        "right_key": ["AccountId"],
        "right_select": ["CaseCount"]
      }
    }
---
الآن ترتفع الحالات إلى حساباتها.

1. أضف عقدة **augment**.
2. **Left** هي عقدة الحسابات، و`Id` مفتاحها.
3. **Right** هي العقدة التي أضافت علامة العدّ، و`AccountId` مفتاحها.
4. سمِّ العلاقة `Cases`.
5. خذ حقل العدّ فقط من الطرف الأيمن.
6. اضبط العملية على **Look Up Multiple Values**.
7. أضف عقدة **register**، وسمِّ مجموعة البيانات، ثم حدّث وشغّل تدفق البيانات.

للتحقق، استكشف مجموعة البيانات الجديدة، وجمّع حسب اسم الحساب واعرض مجموع عدد الحالات. قارن حسابين أو ثلاثة مع Salesforce.

الخطوة 6 هي التي تجعله يعمل. مع العملية الافتراضية، Look Up Single Value، تنتهي المهمة دون خطأ ويعرض كل حساب حالة واحدة على الأكثر.

في الوصفة تفعل هذا بعقدة Join من نوع Lookup وخيارها للقيم المتعددة. تبقى قاعدة اليسار واليمين: الكائن الذي تريد له صفًا واحدًا يأتي أولًا.
